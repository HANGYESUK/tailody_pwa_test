import { apiClient } from "../../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { USAGES_REQUEST_STATUS_ENUM } from "@api/@types";
import getAdminUseGroupRequest from "@api/admin/usage-request/getAdminUseGroupRequest";

export interface PutAdminUseGroupRequestPathParams {
  requestId: number;
}

export interface PutAdminUseGroupRequestBodyParams {
  approved: boolean;
  rejectReason?: string;
}
export type PutAdminUseGroupRequestResponse = {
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
};

export default async function putAdminUseGroupRequest({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PutAdminUseGroupRequestPathParams,
  PutAdminUseGroupRequestBodyParams,
  unknown
>): Promise<APIResponse<PutAdminUseGroupRequestResponse>> {
  return apiClient.put<PutAdminUseGroupRequestResponse>(
    `/api/v1/groups/usages/${pathParams?.requestId}`,
    bodyParams,
  );
}
