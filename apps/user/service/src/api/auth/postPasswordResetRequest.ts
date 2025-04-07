import { apiClient, APIResponse } from "@/api/httpsClient";

export interface PostPasswordResetRequestParams {
  bodyParams: {
    email: string;
  };
}

export default async function postPasswordResetRequest({
  bodyParams,
}: PostPasswordResetRequestParams) {
  return apiClient.post<APIResponse<null>>(
    `/api/v1/auth/password/password-reset-request`,
    {
      ...bodyParams,
    },
  );
}
