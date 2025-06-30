import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "../@types/api";

export type GetFindEmailQueryParamsType = {
  name: string;
};

export type GetFindEmailResponse = string[];

export default async function getFindEmail({
  queryParams,
}: RequestParamsType<unknown, unknown, GetFindEmailQueryParamsType>): Promise<
  APIResponse<GetFindEmailResponse>
> {
  return apiClient.get<GetFindEmailResponse>(`/api/v1/users/find-email`, {
    params: queryParams,
  });
}
