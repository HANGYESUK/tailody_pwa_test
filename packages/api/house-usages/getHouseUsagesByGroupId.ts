import { apiClient } from "../httpsClient";
import { RequestParamsType } from "@common/types";

export type GetHouseAssignmentPathParams = {
  groupId: number;
  nodeId: number;
};

export type GetHouseAssignmentBodyParams = {};

export type GetHouseAssignmentResponse = {
  productSpec: {
    id: number;
    type: string;
    size: string;
    description: string;
    version: number;
  };
  stats: {
    assigned: number;
    total: number;
  };
}[];

export default async function getHouseUsagesByGroupId({
  pathParams,
  queryParams,
}: RequestParamsType<GetHouseAssignmentPathParams, unknown, unknown>) {
  return apiClient.get<GetHouseAssignmentResponse>(
    `/api/v1//house-usages/groups/${pathParams?.groupId}/assignment`,
    { params: queryParams },
  );
}
