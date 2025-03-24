import { apiClient } from "@/api/httpsClient.ts";

export default async function putReadNotification(notificationId: string) {
  return apiClient.put(`/api/v1/notifications/${notificationId}/read`);
}
