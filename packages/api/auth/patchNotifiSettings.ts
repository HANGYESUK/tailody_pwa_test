import { apiClient } from "../httpsClient";
import { APIResponse } from "@common/types";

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
}: PatchNotifiSettingsParams): Promise<
  APIResponse<PatchNotifiSettingsResponse>
> {
  return apiClient.patch<PatchNotifiSettingsResponse>(
    `/api/v1/me/notification-settings`,
    {
      ...bodyParams,
    },
  );
}
