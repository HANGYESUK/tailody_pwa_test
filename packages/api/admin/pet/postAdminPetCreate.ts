import { apiClient } from "../../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { GENDER_ENUM } from "@api/@types/pet";

export type PostAdminPetCreateBodyParams = {
  name: string;
  birthDate?: string;
  breedId: number;
  weight?: number;
  gender?: GENDER_ENUM;
  profileImageUrl?: string;
  desexualized?: boolean;
  ownerId?: string;
  residence?: {
    houseId?: number;
    checkInDate?: string;
  };
};

export type PostAdminPetCreateResponse = {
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

export default async function postAdminPetCreate({
  bodyParams,
}: RequestParamsType<unknown, PostAdminPetCreateBodyParams, unknown>): Promise<
  APIResponse<PostAdminPetCreateResponse>
> {
  return apiClient.post<PostAdminPetCreateResponse>(`/admin/api/pets`, {
    ...bodyParams,
  });
}
