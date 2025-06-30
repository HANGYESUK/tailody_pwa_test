import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { USAGES_REQUEST_STATUS_ENUM } from "@api/@types";

export interface GetMyUseGroupRequestsParams {
  status: USAGES_REQUEST_STATUS_ENUM;
}

export interface GetMyUseGroupRequestContent {
  id: number;
  requesterId: string;
  requesterName: string;
  groupId: number;
  groupName: string;
  status: USAGES_REQUEST_STATUS_ENUM;
  message: string;
  rejectReason: string;
  usageStartAt: string;
  usageEndAt: string;
  petIds: string[];
  updaterId: string;
  updaterName: string;
  createdAt: string;
  updatedAt: string;
  cancellable: boolean;
  processable: boolean;
}

export type GetMyUseGroupRequestResponse = GetMyUseGroupRequestContent[];

export default async function getMyUseGroupRequests({
  queryParams,
}: RequestParamsType<unknown, unknown, GetMyUseGroupRequestsParams>): Promise<
  APIResponse<GetMyUseGroupRequestResponse>
> {
  return apiClient.get<GetMyUseGroupRequestResponse>(
    `/api/v1/groups/usages/my`,
    {
      params: queryParams,
    },
  );
}
