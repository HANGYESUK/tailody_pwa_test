import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";

export type GetHouseAssignmentPathParams = {
  groupId: number;
};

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

export default async function getHouseAssignment({
  pathParams,
}: RequestParamsType<GetHouseAssignmentPathParams, unknown, unknown>): Promise<
  APIResponse<GetHouseAssignmentResponse>
> {
  return apiClient.get<GetHouseAssignmentResponse>(
    `/api/v1/houses/stats/assignment/${pathParams?.groupId}`,
  );
}
