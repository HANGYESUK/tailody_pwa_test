import { apiClient } from "@/api/httpsClient";

export type PostModifiedMyInfoPayload = {
  name: string;
  profileImageUrl?: string;
};

export type PostModifiedMyInfoResponse = {
  id: string;
  email: string;
  name: string;
  profileImageUrl: null | string;
  loginType: string;
  locale: string;
};

export default async function patchModifiedMyInfo({
  name,
  profileImageUrl,
}: PostModifiedMyInfoPayload) {
  return apiClient.patch<PostModifiedMyInfoResponse>(`/api/v1/me`, {
    name,
    profileImageUrl,
  });
}
