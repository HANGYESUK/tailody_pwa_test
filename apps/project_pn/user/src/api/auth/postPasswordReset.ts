import { apiClient } from "@/api/httpsClient";

export interface PatchPasswordResetParams {
  bodyParams: {
    newPassword: string;
  };
  resetToken: string;
}

export default async function patchPasswordReset({
  bodyParams,
  resetToken,
}: PatchPasswordResetParams) {
  return apiClient.patch<null>(
    `/api/v1/me/password`,
    {
      ...bodyParams,
    },
    {
      headers: resetToken ? { "Reset-Token": resetToken } : {}, // 토큰이 있는 경우 헤더에 추가
    },
  );
}
