import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";
import { CHAT_CONTENT_TYPE, CHAT_MESSAGE_TYPE } from "@api/@types/chat";

export type PutMarkAsReadPathParams = {
  roomId?: number | null;
};

export type PutMarkAsReadResponse = {};

export default async function putMarkAsRead({
  pathParams,
}: RequestParamsType<PutMarkAsReadPathParams, unknown, unknown>): Promise<
  APIResponse<PutMarkAsReadResponse>
> {
  return apiClient.put<PutMarkAsReadResponse>(
    `/api/v1/chat/rooms/${pathParams?.roomId}/read`,
  );
}
