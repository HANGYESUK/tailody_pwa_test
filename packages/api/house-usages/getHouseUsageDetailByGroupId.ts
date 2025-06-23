import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { HOUSE_SIZE_ENUM, PRODUCT_TYPE_ENUM } from "@api/@types/nodes";

export type GetHouseUsageDetailByGroupIdPathParams = {
  usageId: number;
};

export type GetHouseUsageDetailByGroupIdQueryParams = {
  groupId: number;
};

export type GetHouseUsageDetailByGroupIdResponse = {
  id: number;
  user: {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
  };
  groupId: number;
  house: {
    id: number;
    displayName: string;
    profileImageUrl: string;
    productSpec: {
      id: number;
      size: HOUSE_SIZE_ENUM;
      productType: PRODUCT_TYPE_ENUM;
      description: string;
    };
  };
  pet: {
    id: string;
    name: string;
    age: number;
    breed: string;
  };
  checkInTime: string;
  checkOutTime: string;
  manager: {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
  };
  note: string;
};

export default async function getHouseUsageDetailByGroupId({
  pathParams,
  queryParams,
}: RequestParamsType<
  GetHouseUsageDetailByGroupIdPathParams,
  unknown,
  GetHouseUsageDetailByGroupIdQueryParams
>): Promise<APIResponse<GetHouseUsageDetailByGroupIdResponse>> {
  return apiClient.get<GetHouseUsageDetailByGroupIdResponse>(
    `/api/v1/house-usages/${pathParams?.usageId}`,
    { params: queryParams },
  );
}
