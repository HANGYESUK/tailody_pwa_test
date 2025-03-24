import { apiClient } from "@/api/httpsClient";

export enum GENDER_ENUM {
  MALE = "MALE",
  FEMALE = "FEMALE",
  NEUTERED = "NEUTERED",
  UNKNOWN = "UNKNOWN",
}

export enum PetOwnershiopStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export type PostRegPetsPayload = {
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
    status: PetOwnershiopStatus;
  };
  profileImageUrl: string;
};

export default async function postRegPet(body: PostRegPetsPayload) {
  return apiClient.post<PostRegPetsResponse>(`/api/v1/pets`, body);
}
