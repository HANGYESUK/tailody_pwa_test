import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";
import { MEMBER_ROLE_ENUM, USER_STATUS_ENUM } from "@api/@types";

export type GetMyInfoResponse = {
  id: string;
  email: string;
  phoneNumber: string;
  name: string;
  emergencyContact: string;
  note: string;
  profileImageUrl: string;
  locale: string;
  status: USER_STATUS_ENUM;
  role: MEMBER_ROLE_ENUM;
  tokenInfo: {
    grantType: string;
    accessToken: string;
    refreshToken: string;
    accessTokenExpiresAt: string;
    refreshTokenExpiresAt: string;
  };
};

export default async function getMyInfo(): Promise<
  APIResponse<GetMyInfoResponse>
> {
  return apiClient.get<GetMyInfoResponse>(`/api/v1/me`);
}
