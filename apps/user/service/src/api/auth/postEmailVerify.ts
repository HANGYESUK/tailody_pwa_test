import { apiClient, APIResponse } from "@/api/httpsClient";

export interface PostEmailVerifyParams {
  bodyParams: {
    email: string;
  };
}

export default async function postEmailVerify({
  bodyParams,
}: PostEmailVerifyParams) {
  return apiClient.post<APIResponse<null>>(`/api/v1/auth/email-verification`, {
    ...bodyParams,
  });
}
