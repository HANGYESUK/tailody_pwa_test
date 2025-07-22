import { apiClient } from "../httpsClient";
import {
  APIResponse,
  BREED_ENUM,
  GENDER_ENUM,
  RequestParamsType,
} from "@api/@types";

export type GetGroupMemberPetDetailPathParams = {
  groupId: number;
  memberId: string;
  petId: string;
};

export type GetGroupMemberPetDetailQueryParams = {
  page: number;
  size: number;
};

export type GetGroupMemberPetDetailResponse = {
  id: string;
  name: string;
  birthDate: string;
  breed: {
    id: number;
    type: BREED_ENUM;
    code: string;
    name: string;
  };
  weight: number;
  gender: GENDER_ENUM;
  profileImageUrl: string;
  desexualized: true;
  ownerId: string;
  ownerships: [
    {
      id: string;
      ownerId: string;
      petId: string;
      status: string;
    },
  ];
  residences: [
    {
      id: string;
      petId: string;
      houseId: number;
      checkInDate: string;
      checkOutDate: string;
      status: string;
    },
  ];
  notes: [
    {
      id: string;
      note: string;
      noteDate: string;
      ownerId: string;
    },
  ];
  createdAt: string;
  updatedAt: string;
  deletedAt: string;
};

export default async function getGroupMemberPets({
  pathParams,
  queryParams,
}: RequestParamsType<
  GetGroupMemberPetDetailPathParams,
  unknown,
  GetGroupMemberPetDetailQueryParams
>): Promise<APIResponse<GetGroupMemberPetDetailResponse>> {
  return apiClient.get<GetGroupMemberPetDetailResponse>(
    `/api/v1/groups/${pathParams?.groupId}/members/${pathParams?.memberId}/pets/${pathParams?.petId}`,
    { params: queryParams },
  );
}
