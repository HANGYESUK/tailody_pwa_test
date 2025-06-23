import { apiClient } from "@/api/httpsClient.ts";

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
