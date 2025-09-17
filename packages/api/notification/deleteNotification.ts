import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";

export interface DeleteNotificationPathParams {
  notificationId: string;
}

export default async function deleteNotification({
  pathParams,
}: RequestParamsType<DeleteNotificationPathParams, unknown, unknown>): Promise<
  APIResponse<unknown>
> {
  return apiClient.delete(
    `/api/v1/notifications/${pathParams?.notificationId}`,
  );
}
