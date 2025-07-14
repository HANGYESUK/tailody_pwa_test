import { apiClient } from "../httpsClient";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";
import { APIResponse, RequestParamsType } from "@api/@types";

export type PutGroupDetailPathParams = {
  groupId: number;
};

export type PutGroupDetailBodyParams = {
  name: string;
  description: string;
  petWeightLimitKg: number;
  location: string;
  contactPhone: string;
  startTime: string;
  endTime: string;
};

export type PutGroupDetailResponse = {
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

export default async function putGroupDetail({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PutGroupDetailPathParams,
  PutGroupDetailBodyParams,
  unknown
>): Promise<APIResponse<PutGroupDetailResponse>> {
  return apiClient.put<PutGroupDetailResponse>(
    `/api/v1/groups/${pathParams?.groupId}`,
    bodyParams,
  );
}
