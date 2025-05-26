import { apiClient } from "../httpsClient";

export interface DeleteNotificationParams {
  pathParams: {
    notificationId: string;
  };
}

export default async function deleteNotification({
  pathParams,
}: DeleteNotificationParams) {
  return apiClient.delete(`/api/v1/notifications/${pathParams.notificationId}`);
}
