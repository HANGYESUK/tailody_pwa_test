import { apiClient } from "@/api/httpsClient.ts";

export enum CONDITION_OPTION_TYPE {
  UPPER_BOUND = "UPPER_BOUND",
  LOWER_BOUND = "LOWER_BOUND",
}

export interface PostRegConditionRequest {
  nodeId: string;
  body: {
    // TODO name값 추가 필요 25.03.21
    metricType: string;
    metadata: {
      thresholdValue: number;
      thresholdType: CONDITION_OPTION_TYPE;
      unit: string;
      severity: string;
    };
  };
}

export type PostRegConditionResponse = {
  id: string;
  name: string;
  metadata: {
    thresholdValue: number;
    thresholdType: CONDITION_OPTION_TYPE;
    unit: string;
  };
  durationSeconds: number;
  frequencyCount: number;
  frequencyMinutes: number;
  active: boolean;
  nodeIds: number[];
  createdAt: string;
  updatedAt: string;
};

export default async function postRegCondition({
  nodeId,
  body,
}: PostRegConditionRequest) {
  return apiClient.post<PostRegConditionResponse>(
    `/api/v1/anomalies/conditions/nodes/${nodeId}`,
    body,
  );
}
