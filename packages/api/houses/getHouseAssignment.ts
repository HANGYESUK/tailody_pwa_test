import { apiClient } from "../httpsClient";
import {
  APIResponse,
  HOUSE_SIZE_ENUM,
  PRODUCT_TYPE_ENUM,
  RequestParamsType,
} from "@api/@types";

export type GetHouseAssignmentPathParams = {
  groupId: number;
};

export type GetHouseAssignmentResponse = {
  productSpec: {
    id: number;
    type: PRODUCT_TYPE_ENUM;
    size: HOUSE_SIZE_ENUM;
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
