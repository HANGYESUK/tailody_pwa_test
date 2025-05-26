import { apiClient } from "../httpsClient";

export type GetNodesMetricsStatusResponse = {
  metrics: {
    TEMPERATURE: {
      normal: number;
      warning: number;
      critical: number;
      unconnected: number;
    };
    HUMIDITY: {
      normal: number;
      warning: number;
      critical: number;
      unconnected: number;
    };
    NOISE: {
      normal: number;
      warning: number;
      critical: number;
      unconnected: number;
    };
    WEIGHT: {
      normal: number;
      warning: number;
      critical: number;
      unconnected: number;
    };
    DUST: {
      normal: number;
      warning: number;
      critical: number;
      unconnected: number;
    };
  };
};

export default async function getNodesMetricsStatus() {
  return apiClient.get<GetNodesMetricsStatusResponse>(
    `/api/v1/nodes/metrics/status`,
  );
}
