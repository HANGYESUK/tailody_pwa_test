import { apiClient } from "../httpsClient";
import { APIResponse, METRIC_ENUM, RequestParamsType } from "@api/@types";
import { DETECTION_STATUS_ENUM } from "@api/@types/detection";

export type GetDetectionsQueryParams = {
  nodeId: number;
  metricType?: METRIC_ENUM;
  status?: DETECTION_STATUS_ENUM;
  startTime?: string;
  endTime?: string;
  page: number;
  size: number;
};

export type GetDetectionsContent = {
  id: string;
  nodeId: number;
  conditionId: string;
  conditionName: string;
  metricType: METRIC_ENUM;
  status: DETECTION_STATUS_ENUM;
  detectedValue: number;
  thresholdValue: number;
  occurrenceTime: string;
  resolvedTime: string;
  manualClosedTime: string;
  persistentNotificationCount: number;
};

export type GetDetectionsResponse = {
  content: GetDetectionsContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
};
export default async function getDetections({
  queryParams,
}: RequestParamsType<unknown, unknown, GetDetectionsQueryParams>): Promise<
  APIResponse<GetDetectionsResponse>
> {
  return apiClient.get<GetDetectionsResponse>(`/api/v1/anomaly-detections`, {
    params: queryParams,
  });
}
