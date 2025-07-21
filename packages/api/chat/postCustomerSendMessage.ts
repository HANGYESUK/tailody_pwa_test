import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";
import { CHAT_CONTENT_TYPE, CHAT_MESSAGE_TYPE } from "@api/@types/chat";

export interface PostCustomerSendMessageBodyParams {
  contentType: CHAT_CONTENT_TYPE;
  messageType: CHAT_MESSAGE_TYPE;
  chatRoomId: number;
  content: string;
  fileName?: string | null;
  fileSize?: number | null;
}

export interface PostCustomerSendMessageResponse {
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

export default async function postCustomerSendMessage({
  bodyParams,
}: RequestParamsType<
  unknown,
  PostCustomerSendMessageBodyParams,
  unknown
>): Promise<APIResponse<PostCustomerSendMessageResponse>> {
  return apiClient.post<PostCustomerSendMessageResponse>(
    `/api/v1/chat/customer/messages`,
    bodyParams,
  );
}
