import { apiClient } from "../httpsClient";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";
import { APIResponse, RequestParamsType } from "@api/@types";

export type GetGroupMembersPathParams = {
  groupId: number;
};

export type GetGroupMembersQueryParams = {
  role?: MEMBER_ROLE_ENUM;
};

export type GetGroupMembersContent = {
  userId: string;
  groupId: number;
  userName: string;
  userEmail: string;
  userPhone: string;
  role: MEMBER_ROLE_ENUM;
  joinedAt: string;
  createdAt: string;
};

export type GetGroupMembersResponse = GetGroupMembersContent[];

export default async function getGroupMembers({
  pathParams,
  queryParams,
}: RequestParamsType<
  GetGroupMembersPathParams,
  unknown,
  GetGroupMembersQueryParams
>): Promise<APIResponse<GetGroupMembersResponse>> {
  return apiClient.get<GetGroupMembersResponse>(
    `/api/v1/groups/${pathParams?.groupId}/members`,
    { params: queryParams },
  );
}
