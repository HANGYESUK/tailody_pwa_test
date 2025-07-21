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

// 원본
const refreshTokenAsync = async (): Promise<string | null> => {
  const previousRefreshToken = localStorage.getItem("refreshToken");
  if (!previousRefreshToken || !axiosInstance) return null;

  try {
    // axios 인스턴스를 직접 사용하여 refresh 요청
    const response = await axiosInstance.post(
      "/api/v1/auth/refresh",
      {},
      {
        headers: {
          "Refresh-Token": `Bearer ${previousRefreshToken}`,
        },
      },
    );

    // @ts-ignore
    const token = response?.data?.data?.accessToken;
    // @ts-ignore
    const refreshToken = response?.data?.data?.refreshToken;

    if (token) {
      localStorage.setItem("token", token);
      if (refreshToken) {
        localStorage.setItem("refreshToken", refreshToken);
      }
      return token;
    }
    return null;
  } catch (error) {
    console.error("refreshToken Error", error);
    return null;
  }
};

const handleLogout = (): void => {
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");
  window.location.href = "/";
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
        // @ts-ignore
        if (response?.data?.data?.tokenInfo) {
          // @ts-ignore
          const token = response?.data?.data?.tokenInfo.accessToken;
          // @ts-ignore
          const refreshToken = response?.data?.data?.tokenInfo.refreshToken;

          if (token) {
            localStorage.setItem("token", token);
            if (refreshToken) {
              localStorage.setItem("refreshToken", refreshToken);
            }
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
              console.log("newToken", newToken);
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
