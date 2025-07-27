import { apiClient } from "../httpsClient";
import { APIResponse, METRIC_ENUM, RequestParamsType } from "@api/@types";
import { DETECTION_STATUS_ENUM } from "@api/@types/detection";

export type PostDetectionControlPathParams = {
  detectionId: string;
};

export type PostDetectionControlBodyParams = {
  status: DETECTION_STATUS_ENUM;
  comment: string;
};

export type PostDetectionControlResponse = {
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
export default async function postDetectionControl({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PostDetectionControlPathParams,
  PostDetectionControlBodyParams,
  unknown
>): Promise<APIResponse<PostDetectionControlResponse>> {
  return apiClient.post<PostDetectionControlResponse>(
    `/api/v1/anomaly-detections/${pathParams?.detectionId}/control`,
    bodyParams,
  );
}
