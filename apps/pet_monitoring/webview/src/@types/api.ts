// types/api.ts
export type RequestParamsType<P = unknown, B = unknown, Q = unknown> = {
  /**
   * URL 경로 파라미터 (예: /users/:userId)
   */
  pathParams?: P;

  /**
   * 요청 본문에 전달될 데이터
   */
  bodyParams?: B;

  /**
   * URL 쿼리 파라미터 (예: ?page=1&limit=10)
   */
  queryParams?: Q;
};
