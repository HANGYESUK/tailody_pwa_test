import { apiClient } from "@/api/httpsClient.ts";

export default async function deleteNotification(notificationId: string) {
  return apiClient.delete(`/api/v1/notifications/${notificationId}`);
}
