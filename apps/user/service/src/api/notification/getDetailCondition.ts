import { apiClient } from "@/api/httpsClient.ts";
import { CONDITION_OPTION_TYPE } from "@/api/notification/postRegCondition.ts";

export interface GetDetailConditionsRequest {
  nodeId: string;
  conditionId: string;
}

export type GetDetailConditionsResponse = {
  id: string;
  name: string;
  metadata: {
    thresholdValue: 31.0;
    thresholdType: CONDITION_OPTION_TYPE;
    unit: string;
  };
  durationSeconds: 300;
  frequencyCount: 3;
  frequencyMinutes: 5;
  active: boolean;
  nodeIds: number[];
  createdAt: string;
  updatedAt: string;
};

export default async function getDetailConditions({
  nodeId,
  conditionId,
}: GetDetailConditionsRequest) {
  return apiClient.get<GetDetailConditionsResponse>(
    `/api/v1/anomalies/conditions/nodes/${nodeId}/conditions/${conditionId}`,
  );
}
