import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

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
}: GetNodesStatusSummaryParams): Promise<
  APIResponse<GetNodesStatusSummaryResponse>
> {
  return apiClient.get<GetNodesStatusSummaryResponse>(
    `/api/v1/nodes/status/summary`,
    { params: queryParams },
  );
}
