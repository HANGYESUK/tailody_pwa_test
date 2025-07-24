import {
  APIResponse,
  CONTROL_ENUM,
  METRIC_ENUM,
  RequestParamsType,
} from "@api/@types";
import { apiClient } from "@api/httpsClient";

export interface PostControlNodePathParams {
  nodeId: number;
}

export interface PostControlNodeBodyParams {
  controlType: CONTROL_ENUM;
  parameters?: {
    value?: number | boolean | null;
  };
}

export interface PostControlNodeActiveFanContent {
  fanStatus: boolean;
  currentSpeed: number;
  timestamp: number;
}

export interface PostControlNodeActiveCurrentMetricContent {
  metrics: {
    type: METRIC_ENUM;
    unit: string;
    stat_type: string;
    value: number;
  }[];
  controlStatus: {
    ACTIVATE_FAN: boolean;
    ACTIVATE_LED: boolean;
    DIMMING_LED: number;
    DIMMING_FAN: number;
  };
  timestamp: number;
  nodeId: number;
  serialNumber: string;
  term: string;
}

export type PostControlNodeResponse = {
  commandId: number;
  controlType: CONTROL_ENUM;
  status: string;
  data: PostControlNodeActiveFanContent &
    PostControlNodeActiveCurrentMetricContent;
  errorMessage?: string;
  executedAt: string;
};

export default async function postControlNode({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PostControlNodePathParams,
  PostControlNodeBodyParams,
  unknown
>): Promise<APIResponse<PostControlNodeResponse>> {
  return apiClient.post<PostControlNodeResponse>(
    `/api/v1/nodes/${pathParams?.nodeId}/control`,
    bodyParams,
    {
      timeout: 15000,
    },
  );
}
