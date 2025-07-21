import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";

export type GetCustomerRoomsQueryParams = {
  groupId?: number;
  page: number;
  size: number;
};

export type GetCustomerRoomsResponseContent = {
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

export type GetCustomerRoomsResponse = {
  content: GetCustomerRoomsResponseContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: true;
  last: true;
};

export default async function getCustomerRooms({
  queryParams,
}: RequestParamsType<unknown, unknown, GetCustomerRoomsQueryParams>): Promise<
  APIResponse<GetCustomerRoomsResponse>
> {
  return apiClient.get<GetCustomerRoomsResponse>(
    `/api/v1/chat/customer/rooms`,
    {
      params: queryParams,
    },
  );
}
