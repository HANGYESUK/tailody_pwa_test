import { apiClient } from "@api/httpsClient";
import { RequestParamsType } from "@api/@types";

export type GetHouseListQueryParams = {
  groupId: number;
};

export type GetHouseListResponse = {
  id: number;
  displayName: string;
  productType: string;
  productSize: string;
  createdAt: string;
}[];

export default async function getHouseList({
  queryParams,
}: RequestParamsType<unknown, unknown, GetHouseListQueryParams>) {
  return apiClient.get<GetHouseListResponse>(`/api/v1/houses`, {
    params: queryParams,
  });
}
