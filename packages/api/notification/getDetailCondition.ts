import { apiClient } from "../httpsClient";
import { CONDITION_OPTION_TYPE } from "../@types/metric";
import { APIResponse } from "@api/@types";

export interface GetDetailConditionsPathParams {
  pathParams: {
    nodeId: string;
    conditionId: string;
  };
}

export interface GetDetailConditionsResponse {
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
}

export default async function getDetailConditions({
  pathParams,
}: GetDetailConditionsPathParams): Promise<
  APIResponse<GetDetailConditionsResponse>
> {
  return apiClient.get<GetDetailConditionsResponse>(
    `/api/v1/anomalies/conditions/nodes/${pathParams.nodeId}/conditions/${pathParams.conditionId}`,
  );
}
