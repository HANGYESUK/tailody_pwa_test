import { apiClient } from "../httpsClient";
import { METRIC_ENUM, METRIC_STAT_ENUM } from "../@types/metric";
import { APIResponse, RequestParamsType } from "@api/@types";

export interface GetNodeMetricCurrentPathParams {
  nodeId: number;
}

export interface GetNodeMetricCurrentResponse {
  metrics: {
    type: METRIC_ENUM;
    unit: string;
    values: {
      stat_type: METRIC_STAT_ENUM;
      value: number;
      timestamp: number;
    }[];
  }[];
  controlStatus: {
    ACTIVATE_FAN: boolean;
    ACTIVATE_LED: boolean;
    OPEN_DOOR: boolean;
    ACTIVATE_COOLING: boolean;
    ACTIVATE_HEATING: boolean;
    DIMMING_LED: number;
    DIMMING_FAN: number;
    SET_TARGET_VALUE_COOLING: number;
  };
  timestamp: number;
  nodeId: number;
}

export default async function getNodeMetricCurrent({
  pathParams,
}: RequestParamsType<
  GetNodeMetricCurrentPathParams,
  unknown,
  unknown
>): Promise<APIResponse<GetNodeMetricCurrentResponse>> {
  return apiClient.get<GetNodeMetricCurrentResponse>(
    `/api/v1/nodes/${pathParams?.nodeId}/metrics/current`,
  );
}
