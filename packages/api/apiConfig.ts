export interface ApiConfig {
  baseUrl: string;
  timeout: number;
  retryCount: number;
  retryDelay: number;
}

// 빌드 시 주입된 환경변수를 사용하는 기본 설정
export const defaultConfig: ApiConfig = {
  baseUrl: "http://localhost:3000",
  timeout: 30000,
  retryCount: 1,
  retryDelay: 1000,
};

// 런타임 설정 관리
let currentConfig: ApiConfig = { ...defaultConfig };
let isConfigLoaded = false; // 환경 변수 로드 상태 플래그

export const getConfig = (): ApiConfig => {
  // 환경 변수가 아직 로드되지 않았다면 로드
  if (!isConfigLoaded) {
    loadConfigFromEnv();
  }
  return currentConfig;
};

// 환경 변수에서 설정을 자동으로 로드하는 함수
export const loadConfigFromEnv = (): void => {
  // 이미 로드되었으면 스킵
  if (isConfigLoaded) {
    return;
  }

  // 브라우저 환경에서만 실행
  if (typeof window !== "undefined") {
    try {
      // Vite 환경
      // @ts-ignore
      if (import.meta?.env) {
        // @ts-ignore
        const env = import.meta.env;

        currentConfig = {
          baseUrl: env.VITE_API_URL || defaultConfig.baseUrl,
          timeout: Number(env.VITE_API_TIMEOUT) || defaultConfig.timeout,
          retryCount:
            Number(env.VITE_API_RETRY_COUNT) || defaultConfig.retryCount,
          retryDelay:
            Number(env.VITE_API_RETRY_DELAY) || defaultConfig.retryDelay,
        };

        console.log("[API Config] Vite env:", currentConfig);
        isConfigLoaded = true; // 로드 완료 표시
        return;
      }

      // Next.js 환경
      if ((window as any).process?.env) {
        const env = (window as any).process.env;

        currentConfig = {
          baseUrl: env.NEXT_PUBLIC_API_URL || defaultConfig.baseUrl,
          timeout: Number(env.NEXT_PUBLIC_API_TIMEOUT) || defaultConfig.timeout,
          retryCount:
            Number(env.NEXT_PUBLIC_API_RETRY_COUNT) || defaultConfig.retryCount,
          retryDelay:
            Number(env.NEXT_PUBLIC_API_RETRY_DELAY) || defaultConfig.retryDelay,
        };

        console.log("[API Config] Next.js env:", currentConfig);
        isConfigLoaded = true; // 로드 완료 표시
        return;
      }
    } catch (error) {
      console.warn("[API Config] Failed to load env:", error);
    }
  }

  // Node.js 환경
  if (typeof window === "undefined") {
    try {
      // process가 정의되어 있는지 확인
      if (typeof process !== "undefined" && process.env) {
        currentConfig = {
          baseUrl: process.env.API_URL || defaultConfig.baseUrl,
          timeout: Number(process.env.API_TIMEOUT) || defaultConfig.timeout,
          retryCount:
            Number(process.env.API_RETRY_COUNT) || defaultConfig.retryCount,
          retryDelay:
            Number(process.env.API_RETRY_DELAY) || defaultConfig.retryDelay,
        };

        console.log("[API Config] Node env:", currentConfig);
      }
    } catch (error) {
      console.warn("[API Config] Failed to load Node env:", error);
    }
    isConfigLoaded = true; // 로드 완료 표시
  }

  // 환경 변수를 찾지 못한 경우에도 로드 완료 표시
  if (!isConfigLoaded) {
    console.log("[API Config] Using default config");
    isConfigLoaded = true;
  }
};
