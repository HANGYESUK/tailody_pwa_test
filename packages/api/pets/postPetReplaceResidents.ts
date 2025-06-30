import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export interface PostPetReplaceResidentsParams {
  pathParams?: { houseId: string };
  bodyParams?: { petIds: string[] };
}

export interface PostPetReplaceResidentsResponse {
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
}

export default async function postPetReplaceResidents({
  pathParams,
  bodyParams,
}: PostPetReplaceResidentsParams): Promise<
  APIResponse<PostPetReplaceResidentsResponse>
> {
  return apiClient.post<PostPetReplaceResidentsResponse>(
    `/api/v1/pets/houses/${pathParams?.houseId}/replace-residents`,
    { ...bodyParams },
  );
}
