// web-manage/src/interceptors/webManageInterceptors.ts
import { InterceptorManager, APIResponse } from "@repo/api";
import { toastMessage } from "@repo/ui";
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

const isTimeoutError = (error: AxiosError): boolean => {
  return error.code === "ECONNABORTED" || error.message.includes("timeout");
};

const isNetworkError = (error: AxiosError): boolean => {
  return (
    !error.response ||
    error.code === "NETWORK_ERROR" ||
    error.message.includes("Network Error")
  );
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
        timeout: 10000, // 토큰 갱신 요청에도 타임아웃 설정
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

const showNetworkErrorToast = (): void => {
  if (toastMessage) {
    toastMessage({
      message: "네트워크 오류가 있습니다. 새로고침을 진행해주세요.",
      type: "error",
    });
  }
};

const showTimeoutErrorToast = (): void => {
  if (toastMessage) {
    toastMessage({
      message: `요청 시간이 초과되었습니다. \n다시 시도해주세요.`,
      type: "error",
    });
  }
};

// HLS/스트리밍 관련 URL 패턴들
const HLS_RELATED_PATTERNS = [
  // "/streaming",
  // "/hls",
  // "/live",
  "/broadcast",
  "/m3u8",
  ".m3u8",
  ".ts",
];

// URL이 HLS/스트리밍 관련인지 확인하는 함수
const isHlsRelatedRequest = (url?: string): boolean => {
  if (!url) return false;
  return HLS_RELATED_PATTERNS.some((pattern) =>
    url.toLowerCase().includes(pattern.toLowerCase()),
  );
};

export const setupWebManageInterceptors = (): InterceptorManager => {
  return {
    request: {
      onFulfilled: (config: InternalAxiosRequestConfig) => {
        const token = getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        // HLS 관련 요청이 아닌 경우에만 기본 타임아웃 설정
        if (!config.timeout && !isHlsRelatedRequest(config.url)) {
          config.timeout = 30000; // 30초 기본 타임아웃
        }

        // HLS 관련 요청인 경우 타임아웃 제거 또는 매우 큰 값으로 설정
        if (isHlsRelatedRequest(config.url)) {
          config.timeout = 0; // 타임아웃 비활성화
          // 또는 config.timeout = 300000; // 5분 등 긴 시간으로 설정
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

        // 타임아웃 에러 처리 - 토스트만 표시하고 재시도 없음
        if (isTimeoutError(error)) {
          // refresh 토큰 요청이나 HLS 관련 요청이 아닌 경우에만 토스트 메시지 표시
          if (
            !originalRequest.url?.includes("/auth/refresh") &&
            !isHlsRelatedRequest(originalRequest.url)
          ) {
            showTimeoutErrorToast();
          }
          throw error; // 재시도 없이 에러 throw
        }

        // 네트워크 오류 처리 (타임아웃 제외)
        if (isNetworkError(error)) {
          // refresh 토큰 요청이나 HLS 관련 요청이 아닌 경우에만 토스트 메시지 표시
          if (
            !originalRequest.url?.includes("/auth/refresh") &&
            !isHlsRelatedRequest(originalRequest.url)
          ) {
            showNetworkErrorToast();
          }

          // 네트워크 오류의 경우 재시도 로직 적용
          if (!originalRequest._retry) {
            let retryCount = 0;
            originalRequest._retry = true;
            const config = { retryCount: 3 };

            while (retryCount < config.retryCount) {
              try {
                await delay(retryCount + 1);

                if (!axiosInstance) {
                  throw new Error("Axios instance not set");
                }

                return axiosInstance.request(originalRequest);
              } catch (retryError) {
                retryCount++;
                if (retryCount === config.retryCount) {
                  // 마지막 재시도도 실패한 경우 네트워크 오류 토스트 다시 표시
                  if (isNetworkError(retryError as AxiosError)) {
                    showNetworkErrorToast();
                  }
                  throw retryError;
                }
              }
            }
          }

          throw error;
        }

        console.error("[originalRequest._retry]", originalRequest._retry);

        // 401 에러 및 토큰 갱신 처리
        if (
          (error.response?.status === 401 || error.response?.status === 403) &&
          !originalRequest._retry
        ) {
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
        } else if (
          (error.response?.status === 401 || error.response?.status === 403) &&
          originalRequest._retry
        ) {
          handleLogout();
        }

        // 서버 에러에 대한 재시도 로직 (네트워크 오류가 아닌 경우)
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
