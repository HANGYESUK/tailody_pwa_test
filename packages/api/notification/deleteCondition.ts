import { apiClient } from "../httpsClient";

export interface DeleteNotificationParams {
  pathParams: {
    conditionId: string;
  };
}

export default async function deleteCondition({
  pathParams,
}: DeleteNotificationParams) {
  return apiClient.delete(
    `/api/v1/anomalies/conditions/${pathParams.conditionId}`,
  );
}
