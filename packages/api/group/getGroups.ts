import { apiClient } from "../httpsClient";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";
import { APIResponse } from "@api/@types";

export type GetGroupsContent = {
  id: number;
  name: string;
  description: string;
  contactPhone: string;
  location: string | null;
  petWeightLimitKg: number | null;
  nodeCount: number | null;
  startTime: string;
  endTime: string;
  timezone: string;
  memberRole: MEMBER_ROLE_ENUM | null;
  createdAt: string;
  updatedAt: string;
};

export type GetGroupsResponse = {
  content: GetGroupsContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
};

export default async function getGroups(): Promise<
  APIResponse<GetGroupsResponse>
> {
  return apiClient.get<GetGroupsResponse>(`/api/v1/groups`);
}
