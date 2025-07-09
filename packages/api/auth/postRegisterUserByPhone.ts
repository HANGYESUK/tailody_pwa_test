import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";

export interface PostRegisterByPhoneBodyParams {
  phone: string;
  name: string;
  password: string;
  emergencyContact?: string;
}

// APIResponse 의 제너릭 타입은 data 타입 주입
export default async function postRegisterUserByPhone({
  bodyParams,
}: RequestParamsType<unknown, PostRegisterByPhoneBodyParams, unknown>): Promise<
  APIResponse<unknown>
> {
  return apiClient.post(`/api/v1/auth/register-by-phone`, { ...bodyParams });
}
