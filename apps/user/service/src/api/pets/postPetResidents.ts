import { apiClient } from "@/api/httpsClient";

export type PostPetResidentsParams = {
  pathParams: {
    houseId: string;
  };
  bodyParams?: {
    petIds?: string[];
    checkInDate: string;
  };
};

export type PostPetResidentsResponse = {
  residences: [
    {
      id: string;
      petId: string;
      house: {
        id: number;
        displayName: string;
        productType: string;
        productSize: string;
        createdAt: string;
      };
      checkInDate: string;
      checkOutDate: string | null;
      status: string;
    },
  ];
  failedCheckins: [];
};

export default async function postPetResidents({
  pathParams,
  bodyParams,
}: PostPetResidentsParams) {
  return apiClient.post<PostPetResidentsResponse>(
    `/api/v1/pets/houses/${pathParams.houseId}/check-in`,
    { ...bodyParams },
  );
}
