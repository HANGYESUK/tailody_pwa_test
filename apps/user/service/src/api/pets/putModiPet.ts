import { apiClient } from "@/api/httpsClient";
import { GENDER_ENUM, PetOwnershiopStatus } from "@/api/pets/postRegPet.ts";

export type PutModifiedPetsPayload = {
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

export type PutModifiedPetsResponse = {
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
    status: PetOwnershiopStatus;
  };
  profileImageUrl: string;
};

export default async function putModiPet(
  petId: string,
  body: PutModifiedPetsPayload,
) {
  return apiClient.put<PutModifiedPetsResponse>(`/api/v1/pets/${petId}`, body);
}
