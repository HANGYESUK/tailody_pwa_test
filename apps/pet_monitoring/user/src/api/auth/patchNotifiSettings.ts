import { apiClient } from "@/api/httpsClient";

export interface PatchNotifiSettingsParams {
  bodyParams?: {
    nightNotificationEnabled?: boolean;
    pushNotificationEnabled?: boolean;
  };
}

export interface PatchNotifiSettingsResponse {
  nightNotificationEnabled: boolean;
  pushNotificationEnabled: boolean;
}

export default async function patchNotifiSettings({
  bodyParams,
}: PatchNotifiSettingsParams) {
  return apiClient.patch<PatchNotifiSettingsResponse>(
    `/api/v1/me/notification-settings`,
    {
      ...bodyParams,
    },
  );
}
