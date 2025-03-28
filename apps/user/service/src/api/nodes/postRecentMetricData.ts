import { apiClient } from "@/api/httpsClient.ts";

export enum COMMAND_ENUM {
  CURRENT_METRICS = "CURRENT_METRICS",
  CONTROL_DOOR = "CONTROL_DOOR",
}

export interface PostRecentMetricDataRequest {
  nodeId: string;
  command: COMMAND_ENUM;
}

export type PostRecentMetricDataResponse = {
  temperature: {
    value: number;
    unit: string;
    active: boolean;
  };
  humidity: {
    value: number;
    unit: string;
    active: boolean;
  };
  dust: {
    value: number;
    unit: string;
    active: boolean;
  };
  noise: {
    value: number;
    unit: string;
    active: boolean;
  };
};

export default async function postRecentMetricData({
  nodeId,
  command,
}: PostRecentMetricDataRequest) {
  return apiClient.post<PostRecentMetricDataResponse>(
    `/api/v1/nodes/${nodeId}/control/${command}`,
  );
}
