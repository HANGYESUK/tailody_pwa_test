import { apiClient } from "@/api/httpsClient.ts";
import { CONDITION_OPTION_TYPE } from "@/api/notification/postRegCondition.ts";
import { METRIC_ENUM } from "@/api/metrics/getMetricsQuery.ts";

export type GetConditionsResponse = {
  id: string;
  name: string;
  metadata: {
    thresholdValue: 31.0;
    thresholdType: CONDITION_OPTION_TYPE;
    unit: string;
  };
  metricType: METRIC_ENUM;
  durationSeconds: 300;
  frequencyCount: 3;
  frequencyMinutes: 5;
  active: boolean;
  nodeIds: number[];
  createdAt: string;
  updatedAt: string;
}[];

export default async function getConditions(nodeId: string) {
  return apiClient.get<GetConditionsResponse>(
    `/api/v1/anomalies/conditions/nodes/${nodeId}`,
  );
}
