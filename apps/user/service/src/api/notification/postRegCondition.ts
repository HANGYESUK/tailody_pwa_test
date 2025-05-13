import { apiClient } from "@/api/httpsClient.ts";
import { CONDITION_OPTION_TYPE } from "@/@types/metric.ts";

export interface PostRegConditionParams {
  pathParams: {
    nodeId: string;
  };
  bodyParams: {
    name: string;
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
  pathParams,
  bodyParams,
}: PostRegConditionParams) {
  return apiClient.post<PostRegConditionResponse>(
    `/api/v1/anomalies/conditions/nodes/${pathParams.nodeId}`,
    { ...bodyParams },
  );
}
