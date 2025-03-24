import { apiClient } from "@/api/httpsClient.ts";

export enum SOURCE_TYPE {
  NODE = "NODE",
  SENSOR = "SENSOR",
  ACTUATOR = "ACTUATOR",
  SYSTEM = "SYSTEM",
  OTHER = "OTHER",
}

export enum NOTICE_TYPE {
  INFO = "INFO",
  WARNING = "WARNING",
  CRITICAL = "CRITICAL",
}

export type GetNotificationsResponse = {
  notifications: {
    // TODO DTO에 맞춰 수정 예정 25.03.21
    id: number;
    channel: string;
    type: NOTICE_TYPE;
    source_type: SOURCE_TYPE;
    read: boolean;
    createdAt: string;
    message: string;
    nodeId: string;
  }[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};

export default async function getNotifications() {
  return apiClient.get<GetNotificationsResponse>(`/api/v1/notifications`);
}
