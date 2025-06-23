import { apiClient } from "../httpsClient";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";
import { APIResponse } from "@api/@types";

export type GetGroupsResponse = {
  id: number;
  name: string;
  description: string;
  memberRole: MEMBER_ROLE_ENUM;
  createdAt: string;
  updatedAt: string;
}[];

export default async function getGroups(): Promise<
  APIResponse<GetGroupsResponse>
> {
  return apiClient.get<GetGroupsResponse>(`/api/v1/groups`);
}
