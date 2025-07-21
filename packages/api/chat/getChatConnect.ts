import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";

export type GetChatConnectQueryParams = {
  lastMessageId?: number;
};

export type GetChatConnectResponse = {
  id: string;
  email: string;
  name: string;
  phoneNumber: string;
  profileImageUrl: null | string;
  loginType: string;
  locale: string;
};

export default async function getChatConnect({
  queryParams,
}: RequestParamsType<unknown, unknown, GetChatConnectQueryParams>): Promise<
  APIResponse<GetChatConnectResponse>
> {
  return apiClient.get<GetChatConnectResponse>(`/api/v1/chat/connect`, {
    params: queryParams,
  });
}
