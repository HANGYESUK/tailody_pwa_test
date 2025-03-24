import { apiClient } from "@/api/httpsClient";

export type GetNotifiSettingsResponse = {
  nightNotificationEnabled: boolean;
  pushNotificationEnabled: boolean;
};

export default async function getNotifiSettings() {
  return apiClient.get<GetNotifiSettingsResponse>(
    `/api/v1/me/notification-settings`,
  );
}
