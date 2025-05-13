import axios, {
  AxiosInstance,
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { getApiUrl, getConfig } from "@api/apiConfig";

export interface APIResponse<T> extends APIErrorResponse {
  success?: boolean;
  code?: string;
  message?: string;
  data?: T;
}

export interface APIErrorResponse {
  timestamp?: string;
  status?: number;
  error?: string;
  path?: string;
}

export interface HttpClientConfig extends Omit<AxiosRequestConfig, "baseURL"> {
  retryCount?: number;
  retryDelay?: number;
  timeout?: number;
}

interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export class HttpClient {
  private readonly instance: AxiosInstance;
  private readonly config: Required<
    Pick<HttpClientConfig, "retryCount" | "retryDelay" | "timeout">
  >;
  private isRefreshing = false;
  private refreshSubscribers: ((token: string) => void)[] = [];

  private static readonly DEFAULT_CONFIG = {
    retryCount: 1,
    retryDelay: 1000,
    timeout: 30000,
  } as const;

  constructor(baseURL: string, config: HttpClientConfig = {}) {
    this.config = {
      ...HttpClient.DEFAULT_CONFIG,
      ...config,
    };

    this.instance = axios.create({
      baseURL,
      timeout: this.config.timeout,
      headers: {
        "Content-Type": "application/json",
      },
      ...config,
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error),
    );

    this.instance.interceptors.response.use(
      (response: AxiosResponse<APIResponse<unknown>>) => {
        const token = response.headers?.authorization;
        const refreshToken = response.headers?.["refresh-token"];

        if (token) {
          // 'Bearer ' 접두사를 제거하고 저장
          const tokenValue = token.startsWith("Bearer ")
            ? token.substring(7)
            : token;
          const refreshTokenValue = refreshToken.startsWith("Bearer ")
            ? refreshToken.substring(7)
            : refreshToken;
          localStorage.setItem("token", tokenValue);
          if (refreshToken) {
            localStorage.setItem("refreshToken", refreshTokenValue);
          }
        }
        return response;
      },
      async (error: AxiosError<APIResponse<unknown>>) => {
        const originalRequest = error.config as RetryableRequest;
        if (!originalRequest) {
          throw error;
        }

        // 401 에러 및 토큰 갱신 처리
        if (error.response?.status === 401 && !originalRequest._retry) {
          // refresh 요청 자체가 실패한 경우
          if (originalRequest.url?.includes("/auth/refresh")) {
            this.handleLogout();
            throw error;
          }

          // 이미 토큰 갱신 중인 경우
          if (this.isRefreshing) {
            try {
              const token = await new Promise<string>((resolve, reject) => {
                this.refreshSubscribers.push(resolve);
              });
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return this.instance(originalRequest);
            } catch (err) {
              return Promise.reject(err);
            }
          }

          // 토큰 갱신 시작
          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            const newToken = await this.refreshToken();
            if (newToken) {
              this.isRefreshing = false;
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              // 대기 중인 요청들에 새 토큰 전달
              this.refreshSubscribers.forEach((callback) => callback(newToken));
              this.refreshSubscribers = [];
              return this.instance(originalRequest);
            }
            throw error;
          } catch (refreshError) {
            this.handleLogout();
            this.isRefreshing = false;
            this.refreshSubscribers = [];
            throw refreshError;
          }
        }

        // 서버 에러에 대한 재시도 로직
        if (this.shouldRetry(error) && !originalRequest._retry) {
          let retryCount = 0;
          originalRequest._retry = true;

          while (retryCount < this.config.retryCount) {
            try {
              await this.delay(this.config.retryDelay * retryCount);
              return await this.instance(originalRequest);
            } catch (retryError) {
              retryCount++;
              if (retryCount === this.config.retryCount) {
                throw retryError;
              }
            }
          }
        }

        throw error;
      },
    );
  }

  private createErrorResponse<T>(
    error: AxiosError<APIResponse<T>>,
  ): APIResponse<T> {
    if (error.response?.data) {
      return error.response.data;
    }

    return {
      success: false,
      code: String(error.response?.status || "UNKNOWN"),
      message: error.message || "서버 에러가 발생했습니다.",
      data: null as T,
    };
  }

  private shouldRetry(error: AxiosError): boolean {
    const status = error.response?.status;
    return !status || (status >= 500 && status <= 599);
  }

  private async delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private getToken(): string | null {
    return localStorage.getItem("token");
  }

  private async refreshToken(): Promise<string | null> {
    const refreshToken = localStorage.getItem("refreshToken");
    if (!refreshToken) return null;

    try {
      const response = await this.instance.post<AuthTokens>(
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
      // 서버에서 받은 토큰이 'Bearer '로 시작하면 제거
      const tokenPared = accessTokenValue.startsWith("Bearer ")
        ? accessTokenValue.substring(7)
        : accessTokenValue;
      const refreshTokenParsed = refreshTokenValue.startsWith("Bearer ")
        ? refreshTokenValue.substring(7)
        : refreshTokenValue;
      localStorage.setItem("token", tokenPared);
      localStorage.setItem("refreshToken", refreshTokenParsed);
      return tokenPared;
    } catch {
      return null;
    }
  }

  private handleLogout(): void {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    window.location.href = "/login";
  }

  public async request<T>(config: AxiosRequestConfig): Promise<APIResponse<T>> {
    try {
      const response = await this.instance.request<APIResponse<T>>(config);
      console.log(`[API RES] : ${response}`);
      return response.data;
    } catch (error) {
      if (error instanceof AxiosError) {
        return this.createErrorResponse(error);
      }
      return {
        success: false,
        code: "UNKNOWN",
        message: "알 수 없는 에러가 발생했습니다.",
        data: null as T,
      };
    }
  }

  public async get<T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<APIResponse<T>> {
    return this.request({ ...config, method: "GET", url });
  }

  public async post<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<APIResponse<T>> {
    return this.request({ ...config, method: "POST", url, data });
  }

  public async put<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<APIResponse<T>> {
    return this.request({ ...config, method: "PUT", url, data });
  }

  public async patch<T>(
    url: string,
    data?: unknown,
    config?: AxiosRequestConfig,
  ): Promise<APIResponse<T>> {
    return this.request({ ...config, method: "PATCH", url, data });
  }

  public async delete<T>(
    url: string,
    config?: AxiosRequestConfig,
  ): Promise<APIResponse<T>> {
    return this.request({ ...config, method: "DELETE", url });
  }
}

export const createApiClient = (baseUrl: string, config?: HttpClientConfig) => {
  return new HttpClient(baseUrl, config);
};

// 싱글톤 인스턴스
let apiClientInstance: HttpClient | null = null;

// API 클라이언트 가져오기 (지연 초기화)
export const getApiClient = (): HttpClient => {
  if (!apiClientInstance) {
    const config = getConfig();
    apiClientInstance = createApiClient(config.baseUrl, {
      timeout: config.timeout,
      retryCount: config.retryCount,
      retryDelay: config.retryDelay,
    });
  }
  return apiClientInstance;
};

// API 클라이언트 초기화 (옵션)
export const initializeApiClient = (
  config?: Partial<HttpClientConfig>,
): void => {
  const apiConfig = getConfig();
  apiClientInstance = createApiClient(getApiUrl(), {
    timeout: apiConfig.timeout,
    retryCount: apiConfig.retryCount,
    retryDelay: apiConfig.retryDelay,
    ...config,
  });
};

// 사용하기 쉽도록 래핑
export const apiClient = {
  get: <T>(url: string, config?: AxiosRequestConfig) =>
    getApiClient().get<T>(url, config),
  post: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    getApiClient().post<T>(url, data, config),
  put: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    getApiClient().put<T>(url, data, config),
  patch: <T>(url: string, data?: unknown, config?: AxiosRequestConfig) =>
    getApiClient().patch<T>(url, data, config),
  delete: <T>(url: string, config?: AxiosRequestConfig) =>
    getApiClient().delete<T>(url, config),
};
