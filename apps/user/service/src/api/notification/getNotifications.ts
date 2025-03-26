import { apiClient } from "@/api/httpsClient.ts";
import { METRIC_ENUM } from "@/api/metrics/getMetricsQuery.ts";

export enum SOURCE_ENUM {
  NODE = "NODE",
  SENSOR = "SENSOR",
  ACTUATOR = "ACTUATOR",
  SYSTEM = "SYSTEM",
  OTHER = "OTHER",
}

export enum CONTROL_ENUM {
  AIR_REFRESHER = "AIR_REFRESHER",
  DOOR_LOCK = "DOOR_LOCK",
}

export enum NOTICE_ENUM {
  INFO = "INFO",
  WARNING = "WARNING",
  CRITICAL = "CRITICAL",
}

export type GetNotificationsRequest = {
  metricType?: METRIC_ENUM;
  controlType?: CONTROL_ENUM;
  nodeId?: string;
};

export type GetNotificationsResponse = {
  content: {
    // TODO DTO에 맞춰 수정 예정 25.03.21
    id: number;
    channel: string;
    type: NOTICE_ENUM;
    source_type: SOURCE_ENUM;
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

export default async function getNotifications(url: string) {
  return apiClient.get<GetNotificationsResponse>(`/api/v1/notifications${url}`);
}
