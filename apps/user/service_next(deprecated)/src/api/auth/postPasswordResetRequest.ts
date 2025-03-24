import { apiClient, APIResponse } from "@/api/httpsClient";

export interface PostPasswordResetRequestPayload {
  email: string;
}

export default async function postPasswordResetRequest({
  email,
}: PostPasswordResetRequestPayload) {
  return apiClient.post<APIResponse<null>>(
    `/api/v1/auth/password/password-reset-request`,
    {
      email,
    },
  );
}
