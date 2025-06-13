// web-manage/src/interceptors/webManageInterceptors.ts
import { InterceptorManager, APIResponse } from "@repo/api";
import {
  AxiosError,
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

// 토큰 갱신 관련 상태
let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

// axios 인스턴스를 직접 받아서 사용
let axiosInstance: AxiosInstance | null = null;

// Axios 인스턴스 설정
export const setAxiosInstance = (instance: AxiosInstance): void => {
  axiosInstance = instance;
};

// 헬퍼 함수들
const shouldRetry = (error: AxiosError): boolean => {
  const status = error.response?.status;
  return !status || (status >= 500 && status <= 599);
};

const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

const getToken = (): string | null => {
  return localStorage.getItem("token");
};

const refreshTokenAsync = async (): Promise<string | null> => {
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken || !axiosInstance) return null;

  try {
    // axios 인스턴스를 직접 사용하여 refresh 요청
    const response = await axiosInstance.post(
      "/api/v1/auth/refresh",
      {},
      {
        headers: {
          "Refresh-Token": `Bearer ${refreshToken}`,
        },
      },
    );

    const accessTokenValue = response.headers?.authorization;
    const refreshTokenValue = response.headers?.["refresh-token"];

    if (accessTokenValue) {
      // 서버에서 받은 토큰이 'Bearer '로 시작하면 제거
      const tokenPared = accessTokenValue.startsWith("Bearer ")
        ? accessTokenValue.substring(7)
        : accessTokenValue;
      const refreshTokenParsed = refreshTokenValue?.startsWith("Bearer ")
        ? refreshTokenValue.substring(7)
        : refreshTokenValue;

      localStorage.setItem("token", tokenPared);
      if (refreshTokenParsed) {
        localStorage.setItem("refreshToken", refreshTokenParsed);
      }
      return tokenPared;
    }

    return null;
  } catch {
    return null;
  }
};

const handleLogout = (): void => {
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
  window.location.href = "/login";
};

export const setupWebManageInterceptors = (): InterceptorManager => {
  return {
    request: {
      onFulfilled: (config: InternalAxiosRequestConfig) => {
        const token = getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      onRejected: (error: unknown) => Promise.reject(error),
    },
    response: {
      onFulfilled: (response: AxiosResponse<APIResponse<unknown>>) => {
        const token = response.headers?.authorization;
        const refreshTokenHeader = response.headers?.["refresh-token"];

        if (token) {
          const tokenValue = token.startsWith("Bearer ")
            ? token.substring(7)
            : token;
          const refreshTokenValue = refreshTokenHeader?.startsWith("Bearer ")
            ? refreshTokenHeader.substring(7)
            : refreshTokenHeader;

          localStorage.setItem("token", tokenValue);
          if (refreshTokenValue) {
            localStorage.setItem("refreshToken", refreshTokenValue);
          }
        }
        return response;
      },
      onRejected: async (error: AxiosError): Promise<unknown> => {
        const originalRequest = error.config as RetryableRequest;
        if (!originalRequest) {
          throw error;
        }

        // 401 에러 및 토큰 갱신 처리
        if (error.response?.status === 401 && !originalRequest._retry) {
          // refresh 요청 자체가 실패한 경우
          if (originalRequest.url?.includes("/auth/refresh")) {
            handleLogout();
            throw error;
          }

          // 이미 토큰 갱신 중인 경우
          if (isRefreshing) {
            try {
              const token = await new Promise<string>((resolve) => {
                refreshSubscribers.push(resolve);
              });
              originalRequest.headers.Authorization = `Bearer ${token}`;

              // axios 인스턴스가 있으면 사용
              if (!axiosInstance) {
                throw new Error("Axios instance not set");
              }

              return axiosInstance.request(originalRequest);
            } catch (err) {
              return Promise.reject(err);
            }
          }

          // 토큰 갱신 시작
          originalRequest._retry = true;
          isRefreshing = true;

          try {
            const newToken = await refreshTokenAsync();

            if (newToken) {
              isRefreshing = false;
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              // 대기 중인 요청들에 새 토큰 전달
              refreshSubscribers.forEach((callback) => callback(newToken));
              refreshSubscribers = [];

              if (!axiosInstance) {
                throw new Error("Axios instance not set");
              }

              return axiosInstance.request(originalRequest);
            }
            throw error;
          } catch (refreshError) {
            handleLogout();
            isRefreshing = false;
            refreshSubscribers = [];
            throw refreshError;
          }
        }

        // 서버 에러에 대한 재시도 로직
        if (shouldRetry(error) && !originalRequest._retry) {
          let retryCount = 0;
          originalRequest._retry = true;
          const config = { retryCount: 3, retryDelay: 1000 };

          while (retryCount < config.retryCount) {
            try {
              await delay(config.retryDelay * retryCount);

              if (!axiosInstance) {
                throw new Error("Axios instance not set");
              }

              return axiosInstance.request(originalRequest);
            } catch (retryError) {
              retryCount++;
              if (retryCount === config.retryCount) {
                throw retryError;
              }
            }
          }
        }

        throw error;
      },
    },
  };
};
