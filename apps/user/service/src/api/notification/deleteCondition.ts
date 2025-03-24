import { apiClient } from "@/api/httpsClient.ts";

export default async function deleteCondition(conditionId: string) {
  return apiClient.delete(`/api/v1/anomalies/conditions/${conditionId}`);
}
