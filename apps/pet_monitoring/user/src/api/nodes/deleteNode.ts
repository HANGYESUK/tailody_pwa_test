import { apiClient } from "@/api/httpsClient";

export interface DeleteNodeParams {
  pathParams: {
    nodeId: string;
  };
}

export default async function deleteNode({ pathParams }: DeleteNodeParams) {
  return apiClient.delete(`/api/v1/nodes/${pathParams.nodeId}`);
}
