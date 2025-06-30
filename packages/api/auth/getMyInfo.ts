import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export type GetMyInfoResponse = {
  id: string;
  email: string;
  name: string;
  phoneNumber: string;
  profileImageUrl: null | string;
  loginType: string;
  locale: string;
};

export default async function getMyInfo(): Promise<
  APIResponse<GetMyInfoResponse>
> {
  return apiClient.get<GetMyInfoResponse>(`/api/v1/me`);
}
