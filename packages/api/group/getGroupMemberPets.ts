import { apiClient } from "../httpsClient";
import { APIResponse, GENDER_ENUM, RequestParamsType } from "@api/@types";

export type GetGroupMemberPetsPathParams = {
  groupId: number;
  memberId: string;
};

export type GetGroupMemberPetsQueryParams = {
  page: number;
  size: number;
};

export type GetGroupMemberPetsContent = {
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
  desexualized: boolean;
};

export type GetGroupMemberPetsResponse = {
  content: GetGroupMemberPetsContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
};

export default async function getGroupMemberPets({
  pathParams,
  queryParams,
}: RequestParamsType<
  GetGroupMemberPetsPathParams,
  unknown,
  GetGroupMemberPetsQueryParams
>): Promise<APIResponse<GetGroupMemberPetsResponse>> {
  return apiClient.get<GetGroupMemberPetsResponse>(
    `/api/v1/groups/${pathParams?.groupId}/members/${pathParams?.memberId}/pets`,
    { params: queryParams },
  );
}
