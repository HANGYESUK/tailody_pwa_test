import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export interface PutReadNotificationParams {
  pathParams: {
    notificationId: string;
  };
}

export default async function putReadNotification({
  pathParams,
}: PutReadNotificationParams): Promise<APIResponse<unknown>> {
  return apiClient.put(
    `/api/v1/notifications/${pathParams.notificationId}/read`,
  );
}
