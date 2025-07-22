import { apiClient } from "../httpsClient";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";
import { APIResponse, RequestParamsType } from "@api/@types";
import { USER_STATUS_ENUM } from "@api/@types";

export type GetGroupMemberDetailPathParams = {
  groupId: number;
  memberId: string;
};

export type GetGroupMemberDetailResponse = {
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
export default async function getGroupMemberDetail({
  pathParams,
  queryParams,
}: RequestParamsType<
  GetGroupMemberDetailPathParams,
  unknown,
  unknown
>): Promise<APIResponse<GetGroupMemberDetailResponse>> {
  return apiClient.get<GetGroupMemberDetailResponse>(
    `/api/v1/groups/${pathParams?.groupId}/members/${pathParams?.memberId}`,
  );
}
