import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";

export interface DeleteUseGroupRequestPathParams {
  requestId: number;
}

export default async function deleteUseGroupRequest({
  pathParams,
}: RequestParamsType<DeleteUseGroupRequestPathParams, unknown>): Promise<
  APIResponse<null>
> {
  return apiClient.delete<null>(
    `/api/v1/groups/usages/${pathParams?.requestId}`,
  );
}
