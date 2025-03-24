import { apiClient } from "@/api/httpsClient.ts";
import { CONDITION_OPTION_TYPE } from "@/api/notification/postRegCondition.ts";

export interface PatchModifiedConditionRequest {
  nodeId: string;
  conditionId: string;
  body: {
    // TODO name값 추가 필요 25.03.21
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
  nodeId,
  conditionId,
  body,
}: PatchModifiedConditionRequest) {
  return apiClient.patch<PatchModifiedConditionResponse>(
    `/api/v1/anomalies/conditions/nodes/${nodeId}/conditions/${conditionId}`,
    body,
  );
}
