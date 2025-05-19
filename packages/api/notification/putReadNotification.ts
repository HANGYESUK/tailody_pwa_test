import { apiClient } from "../httpsClient";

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
