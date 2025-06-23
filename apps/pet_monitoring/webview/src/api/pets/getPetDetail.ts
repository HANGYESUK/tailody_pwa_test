import { apiClient } from "@/api/httpsClient.ts";
import { BREED_ENUM, GENDER_ENUM, RESIDENCE_ENUM } from "@/@types/pet.ts";

export interface GetReportsParams {
  pathParams: {
    petId?: string;
  };
}

export interface GetPetDetailResponse {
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
  residences: [];
  ownership: {
    id: string;
    owner: {
      id: string;
      name: string;
      email: string;
    };
    status: RESIDENCE_ENUM;
  };
  profileImageUrl: string;
  desexualized: null;
}

export default async function getPetDetail({ pathParams }: GetReportsParams) {
  return apiClient.get<GetPetDetailResponse>(
    `/api/v1/pets/${pathParams.petId}`,
  );
}
