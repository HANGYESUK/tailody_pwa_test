import { apiClient } from "../httpsClient";
import { COMMAND_ENUM } from "../@types/nodes";

export interface PostRecentMetricDataParams {
  pathParams: {
    nodeId: string;
    command: COMMAND_ENUM;
  };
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
  pathParams,
}: PostRecentMetricDataParams) {
  return apiClient.post<PostRecentMetricDataResponse>(
    `/api/v1/nodes/${pathParams.nodeId}/control/${pathParams.command}`,
  );
}
