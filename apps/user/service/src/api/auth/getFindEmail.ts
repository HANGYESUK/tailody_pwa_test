import { apiClient } from "@/api/httpsClient";

export interface GetFindEmailQueryParams {
  queryParams: {
    name: string;
  };
}

export type GetFindEmailResponse = string[];

export default async function getFindEmail({
  queryParams,
}: GetFindEmailQueryParams) {
  return apiClient.get<GetFindEmailResponse>(`/api/v1/users/find-email`, {
    params: { ...queryParams },
  });
}
