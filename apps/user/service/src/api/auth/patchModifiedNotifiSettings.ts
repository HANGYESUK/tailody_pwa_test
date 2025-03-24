import { apiClient } from "@/api/httpsClient";

export type PatchModifiedNotifiSettingsPayload = {
  nightNotificationEnabled?: boolean;
  pushNotificationEnabled?: boolean;
};

export type PatchModifiedNotifiSettingsResponse = {
  nightNotificationEnabled: boolean;
  pushNotificationEnabled: boolean;
};

export default async function patchModifiedNotifiSettings({
  nightNotificationEnabled,
  pushNotificationEnabled,
}: PatchModifiedNotifiSettingsPayload) {
  return apiClient.patch<PatchModifiedNotifiSettingsResponse>(
    `/api/v1/me/notification-settings`,
    {
      nightNotificationEnabled,
      pushNotificationEnabled,
    },
  );
}
