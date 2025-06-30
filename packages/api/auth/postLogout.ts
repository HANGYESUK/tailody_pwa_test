import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export type PostLogoutResponse = null;

export default async function postLogout(): Promise<
  APIResponse<PostLogoutResponse>
> {
  return apiClient.post<PostLogoutResponse>(`/api/v1/auth/logout`);
}
