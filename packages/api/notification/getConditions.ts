import { apiClient } from "../httpsClient";
import { CONDITION_OPTION_TYPE, METRIC_ENUM } from "../@types/metric";
import { APIResponse, RequestParamsType } from "@api/@types";

export interface GetConditionsPathParams {
  nodeId: number;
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
}: RequestParamsType<GetConditionsPathParams, unknown, unknown>): Promise<
  APIResponse<GetConditionsResponse>
> {
  return apiClient.get<GetConditionsResponse>(
    `/api/v1/anomalies/conditions/nodes/${pathParams?.nodeId}`,
  );
}
