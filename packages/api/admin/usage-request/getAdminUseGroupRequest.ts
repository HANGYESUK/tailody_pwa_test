import { apiClient } from "../../httpsClient";
import {
  APIResponse,
  RequestParamsType,
  USAGES_REQUEST_STATUS_ENUM,
} from "@api/@types";

export type GetAdminUseGroupRequestPathParams = {
  groupId: number;
};

export type GetAdminUseGroupRequestQueryParams = {
  startDate?: string | null;
  endDate?: string | null;
  requesterId?: number | null;
  status?: USAGES_REQUEST_STATUS_ENUM | null;
  petId?: string | null;
  page: number;
  size: number;
};

export type GetAdminUseGroupRequestContent = {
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

export type GetAdminUseGroupRequestResponse = {
  content: GetAdminUseGroupRequestContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
};

export default async function getAdminUseGroupRequest({
  pathParams,
  queryParams,
}: RequestParamsType<
  GetAdminUseGroupRequestPathParams,
  unknown,
  GetAdminUseGroupRequestQueryParams
>): Promise<APIResponse<GetAdminUseGroupRequestResponse>> {
  return apiClient.get<GetAdminUseGroupRequestResponse>(
    `/api/v1/groups/${pathParams?.groupId}/usages`,
    { params: queryParams },
  );
}
