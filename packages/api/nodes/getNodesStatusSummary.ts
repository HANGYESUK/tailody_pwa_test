import { apiClient } from "../httpsClient";

export type GetNodesStatusSummaryResponse = {
  normal: number;
  warning: number;
  error: number;
};

export default async function getNodesStatusSummary() {
  return apiClient.get<GetNodesStatusSummaryResponse>(
    `/api/v1/nodes/status/summary`,
  );
}
