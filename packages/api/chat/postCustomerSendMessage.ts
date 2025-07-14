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
  id: number | null;
  chatRoomId: number | null;
  senderId: string | null;
  content: string | null;
  contentType: CHAT_CONTENT_TYPE;
  messageType: CHAT_MESSAGE_TYPE;
  fileName: string | null;
  fileSize: number | null;
  createdAt: string | null;
  senderName: string | null;
  senderEmail: string | null;
  fileInfo: {
    fileName: string | null;
    fileSize: number | null;
    fileUrl: string | null;
    contentType: string | null;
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
