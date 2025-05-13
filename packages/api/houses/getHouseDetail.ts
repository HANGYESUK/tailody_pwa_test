import { apiClient } from "../httpsClient";

export interface GetHouseDetailResponse {
  id: string;
  displayName: string;
  productType: string;
  productSize: string;
  createdAt: string;
  residents: [];
}

export default async function getHouseDetail(houseId: string) {
  return apiClient.get<GetHouseDetailResponse>(`/api/v1/houses/${houseId}`);
}
