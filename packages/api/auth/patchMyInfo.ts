import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export type PatchMyInfoParams = {
  bodyParams: {
    name: string;
    emergencyContact: string;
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

export default async function patchMyInfo({
  bodyParams,
}: PatchMyInfoParams): Promise<APIResponse<PatchMyInfoResponse>> {
  return apiClient.patch<PatchMyInfoResponse>(`/api/v1/me`, {
    ...bodyParams,
  });
}
