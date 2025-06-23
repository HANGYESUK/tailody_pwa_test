import { apiClient } from "../httpsClient";
import { METRIC_ENUM } from "../@types/metric";
import { CONTROL_ENUM } from "../@types/nodes";
import {
  CHANNEL_ENUM,
  NOTICE_ENUM,
  SOURCE_ENUM,
  STATUS_ENUM,
} from "../@types/notification";
import { APIResponse } from "@api/@types";
import { GetConditionsResponse } from "@api/notification/getConditions";

export interface GetNotificationsQueryParams {
  nodeId?: string;
  metricType?: METRIC_ENUM;
  controlType?: CONTROL_ENUM;
  read?: boolean;
  page?: number;
  size?: number;
}

export type GetNotificationsContent = {
  // TODO DTO에 맞춰 수정 예정 25.03.21
  id: number;
  channel: CHANNEL_ENUM;
  type: NOTICE_ENUM;
  sourceType: SOURCE_ENUM;
  status: STATUS_ENUM;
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

export default async function getNotifications(
  queryParams?: GetNotificationsQueryParams,
): Promise<APIResponse<GetNotificationsResponse>> {
  return apiClient.get<GetNotificationsResponse>(`/api/v1/notifications`, {
    params: queryParams,
  });
}
