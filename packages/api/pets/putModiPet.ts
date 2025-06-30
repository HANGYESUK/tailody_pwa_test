import { apiClient } from "../httpsClient";
import { GENDER_ENUM, PET_OWNERSHIP_STATUS_ENUM } from "../@types/pet";
import { APIResponse } from "@api/@types";

export interface PutModifiedPetsParams {
  pathParams: {
    petId: string;
  };
  bodyParams?: {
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
}

export interface PutModifiedPetsResponse {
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
}

export default async function putModiPet({
  pathParams,
  bodyParams,
}: PutModifiedPetsParams): Promise<APIResponse<PutModifiedPetsResponse>> {
  return apiClient.put<PutModifiedPetsResponse>(
    `/api/v1/pets/${pathParams.petId}`,
    { ...bodyParams },
  );
}
