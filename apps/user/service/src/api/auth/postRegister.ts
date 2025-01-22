import { apiClient, APIResponse } from "@/api/httpsClient";

export type PostRegisterPayload = {
  email: string;
  verificationCode: string;
  password: string;
  name: string;
  agreeTerms: boolean;
};

// APIResponse 의 제너릭 타입은 data 타입 주입
export default async function postRegister(
  payload: PostRegisterPayload,
): Promise<APIResponse<unknown>> {
  return apiClient.post(`/api/v1/auth/register`, {
    ...payload,
  });
}
