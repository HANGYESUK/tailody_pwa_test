import { apiClient } from "@/api/httpsClient";

type GetNodeDetailPayload = {
  nodeId: number;
  metricType: "TEMPERATURE" | "HUMIDITY" | "NOISE" | "DUST";
};

export type GetNodeDetailResponse = {
  nodeId: string;
  metricType: "TEMPERATURE" | "HUMIDITY" | "NOISE" | "DUST";
  value: number;
  unit: string;
  timestamp: string;
};

export default async function getNodeSpecificData({
  nodeId,
  metricType,
}: GetNodeDetailPayload) {
  return apiClient.get<GetNodeDetailResponse>(
    `/api/v1/metrics/nodes/${nodeId}/current?metricType=${metricType}`,
  );
}
