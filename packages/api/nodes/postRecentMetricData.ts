import { apiClient } from "../httpsClient";
import { COMMAND_ENUM } from "../@types/nodes";
import { APIResponse } from "@api/@types";

export interface PostRecentMetricDataParams {
  pathParams: {
    nodeId: number;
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
}: PostRecentMetricDataParams): Promise<
  APIResponse<PostRecentMetricDataResponse>
> {
  return apiClient.post<PostRecentMetricDataResponse>(
    `/api/v1/nodes/${pathParams.nodeId}/control/${pathParams.command}`,
  );
}
