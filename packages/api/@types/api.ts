// types/api.ts
export type RequestParamsType<
  P = unknown | undefined,
  B = unknown | undefined,
  Q = unknown | undefined,
> = {
  /**
   * URL 경로 파라미터 (예: /users/:userId)
   */
  pathParams?: P;

  /**
   * 요청 본문에 전달될 데이터
   */
  bodyParams?: B;

  /**
   * URL 쿼리 파라미터 (예: ?page.tsx=1&limit=10)
   */
  queryParams?: Q;
};

export interface APIResponse<T = any> extends APIErrorResponse {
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
