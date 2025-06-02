import { apiClient } from "../httpsClient";
import { RequestParamsType } from "@common/types";

export interface DeleteNodePathParams {
  nodeId: string;
}
export interface DeleteNodeQueryParams {
  groupId: string;
}

export default async function deleteNode({
  pathParams,
  queryParams,
}: RequestParamsType<DeleteNodePathParams, unknown, DeleteNodeQueryParams>) {
  return apiClient.delete(`/api/v1/nodes/${pathParams?.nodeId}`, {
    params: queryParams,
  });
}
