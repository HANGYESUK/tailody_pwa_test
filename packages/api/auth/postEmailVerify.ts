import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export interface PostEmailVerifyParams {
  bodyParams: {
    email: string;
  };
}

export default async function postEmailVerify({
  bodyParams,
}: PostEmailVerifyParams): Promise<APIResponse<null>> {
  return apiClient.post<null>(`/api/v1/auth/email-verification`, {
    ...bodyParams,
  });
}
