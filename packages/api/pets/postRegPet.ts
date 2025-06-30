import { apiClient } from "../httpsClient";
import { GENDER_ENUM, PET_OWNERSHIP_STATUS_ENUM } from "../@types/pet";
import { APIResponse } from "@api/@types";

export type PostRegPetsParams = {
  bodyParams: {
    name: string;
    birthDate: string;
    breedId: number;
    weight: number;
    gender: GENDER_ENUM;
    residence?: {
      houseId: number;
      checkInDate: string;
    };
    profileImageUrl?: string;
  };
};

export type PostRegPetsResponse = {
  id: string;
  name: string;
  birthDate: string;
  weight: number;
  gender: GENDER_ENUM;
  breed: {
    id: number;
    code: string;
    type: string;
    name: string;
    description: string;
  };
  notes: [];
  residences: [];
  ownership: {
    id: string;
    owner: {
      id: string;
      name: string;
      email: string;
    };
    status: PET_OWNERSHIP_STATUS_ENUM;
  };
  profileImageUrl: string;
};

export default async function postRegPet({
  bodyParams,
}: PostRegPetsParams): Promise<APIResponse<PostRegPetsResponse>> {
  return apiClient.post<PostRegPetsResponse>(`/api/v1/pets`, { ...bodyParams });
}
