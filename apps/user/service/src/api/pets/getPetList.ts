import { apiClient } from "@/api/httpsClient.ts";
import { GENDER_ENUM, PetOwnershiopStatus } from "@/api/pets/postRegPet.ts";
import { buildUrl } from "@/utils/buildUrl.ts";

export type GetPetListResponse = {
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
    status: PetOwnershiopStatus;
  };
  profileImageUrl: string;
}[];

export default async function getPetList(houseId?: string) {
  return apiClient.get<GetPetListResponse>("/api/v1/pets", {
    params: { houseId },
  });
}
