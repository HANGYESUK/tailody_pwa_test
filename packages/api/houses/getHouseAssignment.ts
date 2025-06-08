import { apiClient } from "../httpsClient";

export type GetHouseAssignmentParams = {
  queryParams: {
    groupId: number;
  };
};

export type GetHouseAssignmentResponse = {
  productSpec: {
    id: number;
    type: string;
    size: string;
    description: string;
    version: number;
  };
  stats: {
    assigned: number;
    total: number;
  };
}[];

export default async function getHouseAssignment({
  queryParams,
}: GetHouseAssignmentParams) {
  return apiClient.get<GetHouseAssignmentResponse>(
    `/api/v1/houses/stats/assignment`,
    { params: queryParams },
  );
}
