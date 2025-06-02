import { apiClient } from "../httpsClient";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";

export type GetGroupsResponse = {
  id: number;
  name: string;
  description: string;
  memberRole: MEMBER_ROLE_ENUM;
  createdAt: string;
  updatedAt: string;
}[];

export default async function getGroups() {
  return apiClient.get<GetGroupsResponse>(`/api/v1/groups`);
}
