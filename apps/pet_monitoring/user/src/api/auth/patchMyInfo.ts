import { apiClient } from "@/api/httpsClient";

export type PatchMyInfoParams = {
  bodyParams: {
    name: string;
    profileImageUrl?: string;
  };
};

export type PatchMyInfoResponse = {
  id: string;
  email: string;
  name: string;
  profileImageUrl: null | string;
  loginType: string;
  locale: string;
};

export default async function patchMyInfo({ bodyParams }: PatchMyInfoParams) {
  return apiClient.patch<PatchMyInfoResponse>(`/api/v1/me`, { ...bodyParams });
}
