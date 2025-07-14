import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";
import { CHAT_CONTENT_TYPE, CHAT_MESSAGE_TYPE } from "@api/@types/chat";

export type GetMessagesPathParams = {
  roomId?: number | null;
};

export type GetMessagesQueryParams = {
  page: number;
  size: number;
};

export type GetMessagesResponseContent = {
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
};

export type GetMessagesResponse = {
  content: GetMessagesResponseContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: true;
  last: true;
};

export default async function getMessages({
  pathParams,
  queryParams,
}: RequestParamsType<
  GetMessagesPathParams,
  unknown,
  GetMessagesQueryParams
>): Promise<APIResponse<GetMessagesResponse>> {
  return apiClient.get<GetMessagesResponse>(
    `/api/v1/chat/rooms/${pathParams?.roomId}/messages`,
    {
      params: queryParams,
    },
  );
}
