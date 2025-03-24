import { apiClient } from "@/api/httpsClient";

export enum METRIC_ENUM {
  TEMPERATURE = "TEMPERATURE",
  HUMIDITY = "HUMIDITY",
  NOISE = "NOISE",
  DUST = "DUST",
}

type GetMetricQueryPayload = {
  nodeId: number;
  startDate: string;
  endDate: string;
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

export default async function getMetricsQuery({
  nodeId,
  startDate,
  endDate,
  metricType,
}: GetMetricQueryPayload) {
  return apiClient.get<GetMetricQueryResponse>(
    `/api/v1/metrics/query?nodeId=${nodeId}&from=${startDate}&to=${endDate}&metricType=${metricType}`,
  );
}
