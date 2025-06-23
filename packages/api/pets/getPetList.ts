import { apiClient } from "../httpsClient";
import {
  BREED_ENUM,
  GENDER_ENUM,
  PET_OWNERSHIP_STATUS_ENUM,
} from "../@types/pet";
import { APIResponse } from "@api/@types";

export interface GetPetListParams {
  queryParams?: {
    houseId?: string;
  };
}

export interface PetList {
  id: string;
  name: string;
  birthDate: string;
  weight: number;
  gender: GENDER_ENUM;
  breed: {
    id: number;
    code: string;
    type: BREED_ENUM;
    name: string;
    description: string;
  };
  notes: [];
  residenceInfo: {
    houseInfo: {
      id: number;
      displayName: string;
      profileImageUrl: string | null;
      productSpec: {
        id: number;
        size: string;
        productType: string;
        description: string;
      };
    };
    checkInDate: string;
    checkOutDate: string | null;
  } | null;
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

export type GetPetListResponse = PetList[];

export default async function getPetList({
  queryParams,
}: GetPetListParams): Promise<APIResponse<GetPetListResponse>> {
  return apiClient.get<GetPetListResponse>("/api/v1/pets", {
    params: { ...queryParams },
  });
}
