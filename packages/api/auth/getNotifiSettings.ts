import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export type GetNotifiSettingsResponse = {
  nightNotificationEnabled: boolean;
  pushNotificationEnabled: boolean;
};

export default async function getNotifiSettings(): Promise<
  APIResponse<GetNotifiSettingsResponse>
> {
  return apiClient.get<GetNotifiSettingsResponse>(
    `/api/v1/me/notification-settings`,
  );
}
