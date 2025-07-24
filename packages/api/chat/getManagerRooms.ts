import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType, USER_STATUS_ENUM } from "@api/@types";

export type GetManagerRoomsQueryParams = {
  groupId?: number;
  page: number;
  size: number;
};

export type GetManagerRoomsResponseContent = {
  id: number;
  manager: {
    id: string;
    email: string;
    phoneNumber: string;
    name: string;
    emergencyContact: string;
    note: string;
    profileImageUrl: string;
    status: USER_STATUS_ENUM;
    deleted: boolean;
  };
  customer: {
    id: string;
    email: string;
    phoneNumber: string;
    name: string;
    emergencyContact: string;
    note: string;
    profileImageUrl: string;
    status: USER_STATUS_ENUM;
    deleted: boolean;
  };
  groupId: number;
  lastMessageContent: string;
  lastMessageAt: string;
  active: boolean;
  assigned: boolean;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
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
