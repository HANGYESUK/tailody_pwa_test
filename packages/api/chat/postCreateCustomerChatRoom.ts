import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";

export interface PostCreateCustomerChatRoomBodyParams {
  groupId: number;
}

export interface PostCreateCustomerChatRoomResponse {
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
  participantName: string;
  participantEmail: string;
}

export default async function postCreateCustomerChatRoom({
  bodyParams,
}: RequestParamsType<
  unknown,
  PostCreateCustomerChatRoomBodyParams,
  unknown
>): Promise<APIResponse<PostCreateCustomerChatRoomResponse>> {
  return apiClient.post<PostCreateCustomerChatRoomResponse>(
    `/api/v1/chat/customer/rooms`,
    bodyParams,
  );
}
