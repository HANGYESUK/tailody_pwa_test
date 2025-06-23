import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export interface DeleteNotificationParams {
  pathParams: {
    notificationId: string;
  };
}

export default async function deleteNotification({
  pathParams,
}: DeleteNotificationParams): Promise<APIResponse<unknown>> {
  return apiClient.delete(`/api/v1/notifications/${pathParams.notificationId}`);
}
