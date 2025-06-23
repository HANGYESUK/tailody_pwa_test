import { apiClient } from "@/api/httpsClient.ts";

export interface PutReadNotificationParams {
  pathParams: {
    notificationId: string;
  };
}

export default async function putReadNotification({
  pathParams,
}: PutReadNotificationParams) {
  return apiClient.put(
    `/api/v1/notifications/${pathParams.notificationId}/read`,
  );
}
