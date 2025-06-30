import { apiClient } from "../httpsClient";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";
import { APIResponse } from "@api/@types";

export type GetMyGroupsContent = {
  id: number;
  name: string;
  description: string;
  contactPhone: string;
  location: string;
  petWeightLimitKg: 0;
  startTime: string;
  endTime: string;
  timezone: string;
  memberRole: MEMBER_ROLE_ENUM;
  createdAt: string;
  updatedAt: string;
};

export type GetMyGroupsResponse = {
  content: GetMyGroupsContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
};

export default async function getMyGroups(): Promise<
  APIResponse<GetMyGroupsResponse>
> {
  return apiClient.get<GetMyGroupsResponse>(`/api/v1/groups/my`);
}
