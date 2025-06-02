import { apiClient } from "../httpsClient";

export type GetNodesStatusSummaryParams = {
  queryParams: {
    groupId: number;
  };
};

export type GetNodesStatusSummaryResponse = {
  normal: number;
  warning: number;
  error: number;
};

export default async function getNodesStatusSummary({
  queryParams,
}: GetNodesStatusSummaryParams) {
  console.log("queryParams", queryParams);
  return apiClient.get<GetNodesStatusSummaryResponse>(
    `/api/v1/nodes/status/summary`,
    { params: queryParams },
  );
}
