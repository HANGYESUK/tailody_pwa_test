import { apiClient } from "../httpsClient";
import { BREED_ENUM } from "../@types/pet";
import { APIResponse } from "@api/@types";

export type GetBreedListResponse = {
  createdAt: string;
  updatedAt: string;
  deleted: boolean;
  deletedAt: string | null;
  id: number;
  type: BREED_ENUM;
  code: string;
  name: string;
  description: string;
}[];

export default async function getBreedList(
  type: BREED_ENUM,
): Promise<APIResponse<GetBreedListResponse>> {
  return apiClient.get<GetBreedListResponse>(`/api/v1/pet-breeds?type=${type}`);
}
