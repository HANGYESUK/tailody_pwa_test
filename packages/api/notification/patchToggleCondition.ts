import { apiClient } from "../httpsClient";
import { CONDITION_OPTION_TYPE } from "../@types/metric";
import { APIResponse, RequestParamsType } from "@api/@types";

export interface PatchToggleConditionPathParams {
  conditionId: string;
}

export interface PatchToggleConditionBodyParams {
  active: boolean;
}

export type PatchToggleoConditionResponse = {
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

export default async function patchToggleCondition({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PatchToggleConditionPathParams,
  PatchToggleConditionBodyParams,
  unknown
>): Promise<APIResponse<PatchToggleoConditionResponse>> {
  return apiClient.patch<PatchToggleoConditionResponse>(
    `/api/v1/anomalies/conditions/${pathParams?.conditionId}/activate`,
    { ...bodyParams },
  );
}
