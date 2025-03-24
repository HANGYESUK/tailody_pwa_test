import { apiClient } from "@/api/httpsClient";

export default async function putWithdraw() {
  return apiClient.put(`/api/v1/me/withdraw`);
}
