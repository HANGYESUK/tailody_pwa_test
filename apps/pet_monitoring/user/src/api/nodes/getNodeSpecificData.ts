import { apiClient } from "@/api/httpsClient";
import { METRIC_ENUM } from "@/@types/metric.ts";

export interface GetNodeDetailParams {
  pathParams: {
    nodeId: number;
    metricType: METRIC_ENUM;
  };
}

export interface GetNodeDetailResponse {
  nodeId: string;
  metricType: METRIC_ENUM;
  value: number;
  unit: string;
  timestamp: string;
}

export default async function getNodeSpecificData({
  pathParams,
}: GetNodeDetailParams) {
  return apiClient.get<GetNodeDetailResponse>(
    `/api/v1/metrics/nodes/${pathParams.nodeId}/current?metricType=${pathParams.metricType}`,
  );
}
