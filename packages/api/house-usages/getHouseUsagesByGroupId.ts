import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { HOUSE_SIZE_ENUM, PRODUCT_TYPE_ENUM } from "@api/@types/nodes";

export type GetHouseUsagesByGroupIdPathParams = {
  groupId: number;
  nodeId: number;
};

export type GetHouseUsagesByGroupIdQueryParams = {
  houseId?: number;
  userId?: string;
  userName?: string;
  userPhone?: string;
  productType?: PRODUCT_TYPE_ENUM;
  productSize?: HOUSE_SIZE_ENUM;
  petName?: string;
  isActive?: boolean;
  page: number;
  size: number;
};

export type GetHouseUsagesByGroupIdResponse = {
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
}: RequestParamsType<
  GetHouseUsagesByGroupIdPathParams,
  unknown,
  GetHouseUsagesByGroupIdQueryParams
>): Promise<APIResponse<GetHouseUsagesByGroupIdResponse>> {
  return apiClient.get<GetHouseUsagesByGroupIdResponse>(
    `/api/v1//house-usages/groups/${pathParams?.groupId}/assignment`,
    { params: queryParams },
  );
}
