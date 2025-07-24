import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { HOUSE_SIZE_ENUM, PRODUCT_TYPE_ENUM } from "@api/@types/nodes";

export type GetHouseUsagesHistoryPathParams = {
  groupId: number;
};

export type GetHouseUsagesHistoryQueryParams = {
  houseId?: number | null;
  userId?: string | null;
  userName?: string | null;
  userPhone?: string | null;
  petName?: string | null;
  managerName?: string | null;
  page: number;
  size: number;
};

export type GetHouseUsagesHistoryContent = {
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

export type GetHouseUsagesHistoryResponse = {
  content: GetHouseUsagesHistoryContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: true;
  last: true;
};

export default async function getHouseUsagesHistory({
  pathParams,
  queryParams,
}: RequestParamsType<
  GetHouseUsagesHistoryPathParams,
  unknown,
  GetHouseUsagesHistoryQueryParams
>): Promise<APIResponse<GetHouseUsagesHistoryResponse>> {
  return apiClient.get<GetHouseUsagesHistoryResponse>(
    `/api/v1/house-usages/groups/${pathParams?.groupId}`,
    { params: queryParams },
  );
}
