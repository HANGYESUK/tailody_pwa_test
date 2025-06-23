import { apiClient } from "../httpsClient";
import { CONDITION_OPTION_TYPE } from "../@types/metric";
import { APIResponse } from "@api/@types";

export interface PatchModifiedConditionParams {
  pathParams: {
    nodeId: string;
    conditionId: string;
  };
  bodyParams: {
    name: string;
    metadata: {
      thresholdValue: number;
      thresholdType: CONDITION_OPTION_TYPE;
      unit: string;
      severity: string;
    };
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

export default async function patchModifiedCondition({
  pathParams,
  bodyParams,
}: PatchModifiedConditionParams): Promise<
  APIResponse<PatchModifiedConditionResponse>
> {
  return apiClient.patch<PatchModifiedConditionResponse>(
    `/api/v1/anomalies/conditions/nodes/${pathParams.nodeId}/conditions/${pathParams.conditionId}`,
    { ...bodyParams },
  );
}
