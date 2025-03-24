import { apiClient, APIResponse } from "@/api/httpsClient";

type PostEmailVerifyPayload = {
  email: string;
};

export default async function postEmailVerify({
  email,
}: PostEmailVerifyPayload) {
  return apiClient.post<APIResponse<null>>(`/api/v1/auth/email-verification`, {
    email,
  });
}
