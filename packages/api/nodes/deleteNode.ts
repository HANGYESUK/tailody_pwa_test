import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";

export interface DeleteNodePathParams {
  nodeId: number;
}
export interface DeleteNodeQueryParams {
  groupId: number;
}

export default async function deleteNode({
  pathParams,
  queryParams,
}: RequestParamsType<
  DeleteNodePathParams,
  unknown,
  DeleteNodeQueryParams
>): Promise<APIResponse<unknown>> {
  return apiClient.delete(`/api/v1/nodes/${pathParams?.nodeId}`, {
    params: queryParams,
  });
}
