import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export interface PostPasswordResetRequestParams {
  bodyParams: {
    email: string;
  };
}

export default async function postPasswordResetRequest({
  bodyParams,
}: PostPasswordResetRequestParams): Promise<APIResponse<null>> {
  return apiClient.post<null>(`/api/v1/auth/password/password-reset-request`, {
    ...bodyParams,
  });
}
