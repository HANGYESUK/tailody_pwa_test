import { apiClient } from "../httpsClient";
import { METRIC_ENUM } from "../@types/metric";

export interface GetNodeSpecificDataParams {
  pathParams: {
    nodeId: number;
    metricType: METRIC_ENUM;
  };
}

export interface GetNodeSpecificDataResponse {
  nodeId: string;
  metricType: METRIC_ENUM;
  value: number;
  unit: string;
  timestamp: string;
}

export default async function getNodeSpecificData({
  pathParams,
}: GetNodeSpecificDataParams) {
  return apiClient.get<GetNodeSpecificDataResponse>(
    `/api/v1/metrics/nodes/${pathParams.nodeId}/current?metricType=${pathParams.metricType}`,
  );
}
