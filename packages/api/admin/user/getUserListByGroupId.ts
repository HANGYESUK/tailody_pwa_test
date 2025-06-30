import { apiClient } from "../../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";

export type GetUserListByGroupIdQueryParamsType = {
  role: MEMBER_ROLE_ENUM;
};

export type GetUserListByGroupIdPathParamsType = {
  groupId: number;
};

export type GetUserListByGroupIdResponse = {
  userId: string;
  groupId: number;
  userName: string;
  userEmail: string;
  userPhone: string;
  role: MEMBER_ROLE_ENUM;
};

export default async function getUserListByGroupId({
  pathParams,
  queryParams,
}: RequestParamsType<
  GetUserListByGroupIdPathParamsType,
  unknown,
  GetUserListByGroupIdQueryParamsType
>): Promise<APIResponse<GetUserListByGroupIdResponse[]>> {
  return apiClient.get<GetUserListByGroupIdResponse[]>(
    `/api/v1/groups/${pathParams?.groupId}/members`,
    {
      params: queryParams,
    },
  );
}
