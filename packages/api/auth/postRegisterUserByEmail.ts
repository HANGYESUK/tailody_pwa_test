import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";

export interface PostRegisterByEmailBodyParams {
  email: string;
  verificationCode: string;
  password: string;
  name: string;
  agreeTerms: boolean;
}

// APIResponse 의 제너릭 타입은 data 타입 주입
export default async function postRegisterUserByEmail({
  bodyParams,
}: RequestParamsType<unknown, PostRegisterByEmailBodyParams, unknown>): Promise<
  APIResponse<unknown>
> {
  return apiClient.post(`/api/v1/auth/register`, { ...bodyParams });
}
