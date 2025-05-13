import { apiClient } from "@/api/httpsClient.ts";
import { CONDITION_OPTION_TYPE, METRIC_ENUM } from "@/@types/metric.ts";

export interface GetConditionsParams {
  pathParams: {
    nodeId: string;
  };
}

// 개별 컨디션 아이템 타입 정의
export interface Condition {
  id: string;
  name: string;
  metadata: {
    thresholdValue: number;
    thresholdType: CONDITION_OPTION_TYPE;
    unit: string;
  };
  metricType: METRIC_ENUM;
  durationSeconds: number;
  frequencyCount: number;
  frequencyMinutes: number;
  active: boolean;
  nodeIds: number[];
  createdAt: string;
  updatedAt: string;
}

// 응답 타입을 인터페이스로 정의
export type GetConditionsResponse = Condition[];

export default async function getConditions({
  pathParams,
}: GetConditionsParams) {
  return apiClient.get<GetConditionsResponse>(
    `/api/v1/anomalies/conditions/nodes/${pathParams.nodeId}`,
  );
}
