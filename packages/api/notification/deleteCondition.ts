import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";

export interface DeleteConditionPathParams {
  conditionId: string;
}

export default async function deleteCondition({
  pathParams,
}: RequestParamsType<DeleteConditionPathParams, unknown, unknown>): Promise<
  APIResponse<unknown>
> {
  return apiClient.delete(
    `/api/v1/anomalies/conditions/${pathParams?.conditionId}`,
  );
}
