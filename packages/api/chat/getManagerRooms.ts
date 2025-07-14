import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";

export type GetManagerRoomsQueryParams = {
  groupId?: number;
  page: number;
  size: number;
};

export type GetManagerRoomsResponseContent = {
  id: number;
  managerId: string;
  customerId: string;
  groupId: number;
  lastMessageContent: string;
  lastMessageAt: string;
  active: boolean;
  assigned: boolean;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
  participantName: string | null;
  participantEmail: string | null;
};

export type GetManagerRoomsResponse = {
  content: GetManagerRoomsResponseContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: true;
  last: true;
};

export default async function getManagerRooms({
  queryParams,
}: RequestParamsType<unknown, unknown, GetManagerRoomsQueryParams>): Promise<
  APIResponse<GetManagerRoomsResponse>
> {
  return apiClient.get<GetManagerRoomsResponse>(`/api/v1/chat/rooms`, {
    params: queryParams,
  });
}
