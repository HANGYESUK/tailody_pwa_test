import { apiClient } from "@/api/httpsClient";

export type PostPetResidentsPayload = {
  petIds?: string[];
  checkInDate: string;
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

export default async function postPetResidents(
  houseId: string,
  body: PostPetResidentsPayload,
) {
  return apiClient.post<PostPetResidentsResponse>(
    `/api/v1/pets/houses/${houseId}/check-in`,
    body,
  );
}
