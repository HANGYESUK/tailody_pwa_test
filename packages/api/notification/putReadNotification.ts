import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";

export interface PutReadNotificationPathParams {
  notificationId: string;
}

export default async function putReadNotification({
  pathParams,
}: RequestParamsType<PutReadNotificationPathParams, unknown, unknown>): Promise<
  APIResponse<unknown>
> {
  return apiClient.put(
    `/api/v1/notifications/${pathParams?.notificationId}/read`,
  );
}
