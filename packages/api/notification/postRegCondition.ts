import { apiClient } from "../httpsClient";
import { CONDITION_OPTION_TYPE } from "../@types/metric";
import { APIResponse, RequestParamsType } from "@api/@types";

export interface PostRegConditionPathParams {
  nodeId: string;
}

export interface PostRegConditionBodyParams {
  name: string;
  metricType: string;
  metadata: {
    thresholdValue: number;
    thresholdType: CONDITION_OPTION_TYPE;
    unit: string;
    severity: string;
  };
}

export type PostRegConditionResponse = {
  id: string;
  name: string;
  metadata: {
    thresholdValue: number;
    thresholdType: CONDITION_OPTION_TYPE;
    unit: string;
  };
  durationSeconds: number;
  frequencyCount: number;
  frequencyMinutes: number;
  active: boolean;
  nodeIds: number[];
  createdAt: string;
  updatedAt: string;
};

export default async function postRegCondition({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PostRegConditionPathParams,
  PostRegConditionBodyParams,
  unknown
>): Promise<APIResponse<PostRegConditionResponse>> {
  return apiClient.post<PostRegConditionResponse>(
    `/api/v1/anomalies/conditions/nodes/${pathParams?.nodeId}`,
    { ...bodyParams },
  );
}
