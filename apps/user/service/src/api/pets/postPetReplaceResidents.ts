import { apiClient } from "@/api/httpsClient";

export type PostPetReplaceResidentsPayload = {
  petIds?: string[];
};

export type PostPetReplaceResidentsResponse = {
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
  failedCheckins: [
    {
      petId: string;
      reason: string;
      details: string;
    },
  ];
};

export default async function postPetReplaceResidents(
  houseId: string,
  body: PostPetReplaceResidentsPayload,
) {
  return apiClient.post<PostPetReplaceResidentsResponse>(
    `/api/v1/pets/houses/${houseId}/replace-residents`,
    body,
  );
}
