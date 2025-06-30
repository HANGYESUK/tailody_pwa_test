import { apiClient } from "../httpsClient";
import { CONDITION_OPTION_TYPE } from "../@types/metric";
import { APIResponse } from "@api/@types";

export interface PatchModifiedConditionParams {
  pathParams: {
    conditionId: string;
  };
  bodyParams: {
    active: boolean;
  };
}

export type PatchModifiedConditionResponse = {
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
}: PatchModifiedConditionParams): Promise<
  APIResponse<PatchModifiedConditionResponse>
> {
  return apiClient.patch<PatchModifiedConditionResponse>(
    `/api/v1/anomalies/conditions/${pathParams.conditionId}/activate`,
    { ...bodyParams },
  );
}
