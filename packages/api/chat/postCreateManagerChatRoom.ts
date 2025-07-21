import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";

export interface PostCreateManagerChatRoomBodyParams {
  groupId: number;
  customerId: string;
}

export interface PostCreateManagerChatRoomResponse {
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

export default async function postCreateManagerChatRoom({
  bodyParams,
}: RequestParamsType<
  unknown,
  PostCreateManagerChatRoomBodyParams,
  unknown
>): Promise<APIResponse<PostCreateManagerChatRoomResponse>> {
  return apiClient.post<PostCreateManagerChatRoomResponse>(
    `/api/v1/chat/manager/rooms`,
    bodyParams,
  );
}
