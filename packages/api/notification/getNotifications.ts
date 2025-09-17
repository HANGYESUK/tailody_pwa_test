import { apiClient } from "../httpsClient";
import { METRIC_ENUM } from "../@types/metric";
import { CONTROL_ENUM } from "../@types/nodes";
import {
  NOTIFICATION_CHANNEL_ENUM,
  NOTICE_ENUM,
  SOURCE_ENUM,
  NOTIFICATION_STATUS_ENUM,
} from "../@types/notification";
import { APIResponse, RequestParamsType } from "@api/@types";

export interface GetNotificationsQueryParams {
  nodeId?: number;
  metricType?: METRIC_ENUM;
  controlType?: CONTROL_ENUM;
  read?: boolean;
  page?: number;
  size?: number;
}

export type GetNotificationsContent = {
  // TODO DTO에 맞춰 수정 예정 25.03.21
  id: number;
  channel: NOTIFICATION_CHANNEL_ENUM;
  type: NOTICE_ENUM;
  sourceType: SOURCE_ENUM;
  status: NOTIFICATION_STATUS_ENUM;
  read: boolean;
  createdAt: string;
  message: string;
  nodeId: string;
  resolvedAt: string | null;
  metricCautions: METRIC_ENUM[];
  controlCautions: CONTROL_ENUM[];
};

export type GetNotificationsResponse = {
  content: GetNotificationsContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
};

export default async function getNotifications({
  queryParams,
}: RequestParamsType<unknown, unknown, GetNotificationsQueryParams>): Promise<
  APIResponse<GetNotificationsResponse>
> {
  return apiClient.get<GetNotificationsResponse>(`/api/v1/notifications`, {
    params: queryParams,
  });
}
