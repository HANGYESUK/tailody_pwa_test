import { apiClient } from "@/api/httpsClient";

export type GetHouseListResponse = {
  id: number;
  displayName: string;
  productType: string;
  productSize: string;
  createdAt: string;
}[];

export default async function getHouseList() {
  return apiClient.get<GetHouseListResponse>(`/api/v1/houses`);
}
