import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";
import { CHAT_CONTENT_TYPE, CHAT_MESSAGE_TYPE } from "@api/@types/chat";

export interface PostManagerSendMessageBodyParams {
  contentType: CHAT_CONTENT_TYPE;
  messageType: CHAT_MESSAGE_TYPE;
  chatRoomId: number;
  content: string;
  fileName?: string | null;
  fileSize?: number | null;
}

export interface PostManagerSendMessageResponse {
  id: number;
  chatRoomId: number;
  senderId: string;
  content: string;
  contentType: CHAT_CONTENT_TYPE;
  messageType: CHAT_MESSAGE_TYPE;
  fileName: string;
  fileSize: number;
  createdAt: string;
  senderName: string;
  senderEmail: string;
  fileInfo: {
    fileName: string;
    fileSize: number;
    fileUrl: string;
    contentType: string;
  };
}

export default async function postManagerSendMessage({
  bodyParams,
}: RequestParamsType<
  unknown,
  PostManagerSendMessageBodyParams,
  unknown
>): Promise<APIResponse<PostManagerSendMessageResponse>> {
  return apiClient.post<PostManagerSendMessageResponse>(
    `/api/v1/chat/manager/messages`,
    bodyParams,
  );
}
