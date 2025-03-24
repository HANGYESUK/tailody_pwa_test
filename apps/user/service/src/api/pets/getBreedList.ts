import { apiClient } from "@/api/httpsClient.ts";

export enum BreedEnum {
  DOG = "DOG",
  CAT = "CAT",
}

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

export default async function getBreedList(type: BreedEnum) {
  return apiClient.get<GetBreedListResponse>(`/api/v1/pet-breeds?type=${type}`);
}
