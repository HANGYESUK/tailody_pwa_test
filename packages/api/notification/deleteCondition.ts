import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export interface DeleteNotificationParams {
  pathParams: {
    conditionId: string;
  };
}

export default async function deleteCondition({
  pathParams,
}: DeleteNotificationParams): Promise<APIResponse<unknown>> {
  return apiClient.delete(
    `/api/v1/anomalies/conditions/${pathParams.conditionId}`,
  );
}
