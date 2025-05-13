import { apiClient } from "@/api/httpsClient.ts";
import { METRIC_ENUM } from "@/@types/metric.ts";
import { CONTROL_ENUM } from "@/@types/nodes.ts";
import { NOTICE_ENUM, SOURCE_ENUM } from "@/@types/notification.ts";

export interface GetNotificationsQueryParams {
  nodeId: string;
  metricType: METRIC_ENUM;
  controlType: CONTROL_ENUM;
  page: number;
  size: number;
}

export type GetNotificationsResponse = {
  content: {
    // TODO DTO에 맞춰 수정 예정 25.03.21
    id: number;
    channel: string;
    type: NOTICE_ENUM;
    sourceType: SOURCE_ENUM;
    read: boolean;
    createdAt: string;
    message: string;
    nodeId: string;
  }[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
};

export default async function getNotifications(
  queryParams: GetNotificationsQueryParams,
) {
  return apiClient.get<GetNotificationsResponse>(`/api/v1/notifications`, {
    params: queryParams,
  });
}
