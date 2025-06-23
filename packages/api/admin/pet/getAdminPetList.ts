import { apiClient } from "../../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { GENDER_ENUM } from "@api/@types/pet";

export type GetAdminPetListQueryParamsType = {
  name?: string;
  ownerId?: string;
  breedId?: string;
  gender?: string;
  desexualized?: boolean;
  page: number;
  size: number;
};

export type GetAdminPetListResponseContent = {
  id: string;
  name: string;
  birthDate: string;
  breed: {
    id: number;
    type: string;
    code: string;
    name: string;
  };
  weight: number;
  gender: GENDER_ENUM;
  profileImageUrl: string;
  desexualized: true;
};

export type GetAdminPetListResponse = {
  content: GetAdminPetListResponseContent[];
  pageNumber: 0;
  pageSize: 0;
  totalPages: 0;
  totalElements: 0;
  first: true;
  last: true;
};

export default async function getAdminPetList({
  queryParams,
}: RequestParamsType<
  unknown,
  unknown,
  GetAdminPetListQueryParamsType
>): Promise<APIResponse<GetAdminPetListResponse>> {
  return apiClient.get<GetAdminPetListResponse>(`/admin/api/pets`, {
    params: queryParams,
  });
}
