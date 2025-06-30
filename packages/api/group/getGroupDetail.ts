import { apiClient } from "../httpsClient";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";
import { APIResponse, RequestParamsType } from "@api/@types";

export type GetGroupDetailPathParams = {
  groupId: number;
};

export type GetGroupDetailResponse = {
  id: number;
  name: string;
  description: string;
  contactPhone: string;
  location: string;
  petWeightLimitKg: number;
  startTime: string;
  endTime: string;
  timezone: string;
  memberRole: MEMBER_ROLE_ENUM;
  createdAt: string;
  updatedAt: string;
};

export default async function getGroupDetail({
  pathParams,
}: RequestParamsType<GetGroupDetailPathParams, unknown, unknown>): Promise<
  APIResponse<GetGroupDetailResponse>
> {
  return apiClient.get<GetGroupDetailResponse>(
    `/api/v1/groups/${pathParams?.groupId}`,
  );
}
