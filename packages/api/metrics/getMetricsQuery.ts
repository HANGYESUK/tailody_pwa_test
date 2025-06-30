import { apiClient } from "../httpsClient";
import { METRIC_ENUM } from "../@types/metric";
import { APIResponse } from "@api/@types";

export type GetMetricQueryParams = {
  nodeId: number;
  from: string;
  to: string;
  metricType: METRIC_ENUM;
};

export type GetMetricQueryResponse = {
  data: {
    resultType: "matrix";
    result: {
      metric: {
        __name__: "temperature";
        node_id: "22";
        serial_number: "JSN_90002";
        unit: "CELSIUS";
      };
      values: [number, string][];
    }[];
  };
};

export default async function getMetricsQuery(
  queryParams: GetMetricQueryParams,
): Promise<APIResponse<GetMetricQueryResponse>> {
  return apiClient.get<GetMetricQueryResponse>(`/api/v1/metrics/query`, {
    params: { ...queryParams },
  });
}
