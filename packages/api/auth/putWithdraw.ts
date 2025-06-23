import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export default async function putWithdraw(): Promise<APIResponse<unknown>> {
  return apiClient.put(`/api/v1/me/withdraw`);
}
