import { apiClient } from "../httpsClient";
import {
  APIResponse,
  CONDITION_OPTION_TYPE,
  METRIC_ENUM,
  RequestParamsType,
} from "@api/@types";
import { DETECTION_STATUS_ENUM } from "@api/@types/detection";

export type GetDetectionDetailPathParams = {
  detectionId: string;
};

export type GetDetectionDetailDetection = {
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

export type GetDetectionDetailCondition = {
  id: string;
  name: string;
  targetNodeId: number;
  metricType: METRIC_ENUM;
  metadata: {
    thresholdValue: number;
    thresholdType: CONDITION_OPTION_TYPE;
    unit: string;
    resolutionCheckCount: number;
    resolutionThreshold: number;
    resolutionIntervalSeconds: number;
  };
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type GetDetectionDetailEvent = {
  id: number;
  previousStatus: DETECTION_STATUS_ENUM;
  newStatus: DETECTION_STATUS_ENUM;
  triggerType: string;
  triggerValue: number;
  triggeredBy: string;
  comment: string;
  occurredAt: string;
};

export type GetDetectionDetailResponse = {
  condition: GetDetectionDetailCondition;
  detection: GetDetectionDetailDetection;
  events: GetDetectionDetailEvent[];
};
export default async function getDetectionDetail({
  pathParams,
}: RequestParamsType<GetDetectionDetailPathParams, unknown, unknown>): Promise<
  APIResponse<GetDetectionDetailResponse>
> {
  return apiClient.get<GetDetectionDetailResponse>(
    `/api/v1/anomaly-detections/${pathParams?.detectionId}`,
  );
}
