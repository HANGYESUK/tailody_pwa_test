import { apiClient } from "@/api/httpsClient";

export type GetMyInfoResponse = {
  id: string;
  email: string;
  name: string;
  profileImageUrl: null | string;
  loginType: string;
  locale: string;
};

export default async function getMyInfo() {
  return apiClient.get<GetMyInfoResponse>(`/api/v1/me`);
}
