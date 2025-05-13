export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  retryCount: number;
  retryDelay: number;
}

// 빌드 시 주입된 환경변수를 사용하는 기본 설정
export const defaultConfig: ApiConfig = {
  baseUrl: process.env.API_URL || "http://localhost:3000",
  timeout: Number(process.env.API_TIMEOUT) || 30000,
  retryCount: Number(process.env.API_RETRY_COUNT) || 1,
  retryDelay: Number(process.env.API_RETRY_DELAY) || 1000,
};

// 런타임 설정 관리
let currentConfig: ApiConfig = { ...defaultConfig };

export const getConfig = (): ApiConfig => currentConfig;

export const setConfig = (config: Partial<ApiConfig>): void => {
  currentConfig = { ...currentConfig, ...config };
};

// 환경별 설정을 가져오는 함수
export const getApiUrl = (): string => {
  // 1. 런타임에 설정된 값 우선
  if (currentConfig.baseUrl !== defaultConfig.baseUrl) {
    return currentConfig.baseUrl;
  }

  // 2. 환경 변수 체크 (Vite)
  if (typeof window !== "undefined") {
    try {
      // @ts-ignore - Vite 환경
      if (import.meta && import.meta.env && import.meta.env.VITE_API_URL) {
        // @ts-ignore
        return import.meta.env.VITE_API_URL;
      }

      // Next.js 환경
      if (
        (window as any).process &&
        (window as any).process.env.NEXT_PUBLIC_API_URL
      ) {
        return (window as any).process.env.NEXT_PUBLIC_API_URL;
      }
    } catch (e) {
      // 환경 변수 접근 실패 시 무시
    }
  }

  // 3. Node.js 환경
  if (typeof window === "undefined" && process.env.API_URL) {
    console.log(process.env.API_URL);
    return process.env.API_URL;
  }

  // 4. 빌드 시 주입된 기본값
  return currentConfig.baseUrl;
};

// 환경 변수 정보 출력 (디버깅용)
export const printEnvInfo = (): void => {
  console.log("[API Config] Default configuration:", defaultConfig);
  console.log("[API Config] Current configuration:", currentConfig);
};
