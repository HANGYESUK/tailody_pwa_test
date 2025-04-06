import { apiClient } from "@/api/httpsClient.ts";
import { GENDER_ENUM } from "@/api/pets/postRegPet.ts";
import { BreedEnum } from "@/api/pets/getBreedList.ts";
import { buildUrl } from "@/utils/buildUrl.ts";

export enum Residence_ENUM {
  ACTIVE = "active",
  INACTIVE = "inactive",
}

export type GetPetDetailResponse = {
  id: string;
  name: string;
  birthDate: string;
  weight: number;
  gender: GENDER_ENUM;
  breed: {
    id: number;
    code: string;
    type: BreedEnum;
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
    status: Residence_ENUM;
  };
  profileImageUrl: string;
  desexualized: null;
};

export default async function getPetDetail(petId?: string) {
  return apiClient.get<GetPetDetailResponse>(`/api/v1/pets/${petId}`);
}
