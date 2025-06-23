import { apiClient } from "@/api/httpsClient";

export type PostLogoutResponse = null;

export default async function postLogout() {
  return apiClient.post<PostLogoutResponse>(`/api/v1/auth/logout`);
}
