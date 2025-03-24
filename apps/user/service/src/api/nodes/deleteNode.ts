import { apiClient } from "@/api/httpsClient";

export default async function deleteNode(nodeId: string) {
  return apiClient.delete(`/api/v1/nodes/${nodeId}`);
}
