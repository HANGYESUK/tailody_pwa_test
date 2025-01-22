import axios, {
  AxiosInstance,
  AxiosError,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";

// API 응답 통합 인터페이스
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
  token: string;
  refreshToken: string;
}

export class HttpClient {
  private readonly instance: AxiosInstance;
  private readonly config: Required<
    Pick<HttpClientConfig, "retryCount" | "retryDelay" | "timeout">
  >;

  private static readonly DEFAULT_CONFIG = {
    retryCount: 3,
    retryDelay: 1000,
    timeout: 30000,
  } as const;

  constructor(
    private readonly baseURL: string,
    config: HttpClientConfig = {},
  ) {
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
    );

    // response interceptor는 단순화
    this.instance.interceptors.response.use(
      (response: AxiosResponse<APIResponse<unknown>>) => {
        return response;
      },
      async (error: AxiosError<APIResponse<unknown>>) => {
        const originalRequest = error.config as RetryableRequest;
        if (!originalRequest) {
          throw error;
        }

        if (error.response?.status === 401 && !originalRequest._retry) {
          const newToken = await this.refreshToken();
          if (newToken) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            return this.instance(originalRequest);
          }
          this.handleLogout();
          throw error;
        }

        if (this.shouldRetry(error) && !originalRequest._retry) {
          let retryCount = 0;
          originalRequest._retry = true;

          while (retryCount < this.config.retryCount) {
            try {
              return await this.instance(originalRequest);
            } catch (retryError) {
              retryCount++;
              if (retryCount === this.config.retryCount) {
                throw retryError;
              }
              await this.delay(this.config.retryDelay * retryCount);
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
      message: error.response?.data?.message || "서버 에러가 발생했습니다.",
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
      const response = await this.instance.post<AuthTokens>("/auth/refresh", {
        refreshToken,
      });
      const { token } = response.data;
      localStorage.setItem("token", token);
      return token;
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
      return response.data; // 여기서 response.data가 APIResponse<T> 형태
    } catch (error) {
      if (error instanceof AxiosError) {
        return this.createErrorResponse(error as AxiosError<APIResponse<T>>);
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

export const apiClient = createApiClient(
  process.env.NEXT_PUBLIC_API_URL || "",
  {
    timeout: 5000,
    retryCount: 3,
    retryDelay: 1000,
  },
);
