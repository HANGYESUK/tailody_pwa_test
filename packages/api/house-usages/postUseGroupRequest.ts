import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";

export interface PostUseGroupRequestPathParams {
  groupId: number;
}

export interface PostUseGroupRequestBodyParams {
  usageStartAt: string;
  usageEndAt: string;
  petIds: string[];
  message?: string;
}
export default async function postUseGroupRequest({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PostUseGroupRequestPathParams,
  PostUseGroupRequestBodyParams,
  unknown
>): Promise<APIResponse<null>> {
  return apiClient.post<null>(`/api/v1/groups/${pathParams?.groupId}/usages`, {
    ...bodyParams,
  });
}
