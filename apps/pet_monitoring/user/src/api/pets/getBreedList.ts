import { apiClient } from "@/api/httpsClient.ts";
import { BREED_ENUM } from "@/@types/pet.ts";

export type GetBreedListResponse = {
  createdAt: string;
  updatedAt: string;
  deleted: boolean;
  deletedAt: string | null;
  id: number;
  type: "DOG";
  code: string;
  name: string;
  description: string;
}[];

export default async function getBreedList(type: BREED_ENUM) {
  return apiClient.get<GetBreedListResponse>(`/api/v1/pet-breeds?type=${type}`);
}
