import { apiClient } from "@/api/httpsClient";

export interface PatchPasswordResetPayload {
  newPassword: string;
  resetToken: string;
}

export default async function patchPasswordReset({
  newPassword,
  resetToken,
}: PatchPasswordResetPayload) {
  return apiClient.patch<null>(
    `/api/v1/me/password`,
    {
      newPassword,
    },
    {
      headers: resetToken ? { "Reset-Token": resetToken } : {}, // 토큰이 있는 경우 헤더에 추가
    },
  );
}
