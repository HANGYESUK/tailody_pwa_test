import { apiClient } from "../httpsClient";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";
import { APIResponse, RequestParamsType } from "@common/types";
import { RESIDENCE_STATUS_ENUM } from "@api/@types/nodes";

export type GetMemberDetailsByGroupIdPathParams = {
  groupId: string;
};

export type GetMemberDetailsByGroupIdQueryParams = {
  role: MEMBER_ROLE_ENUM;
  name?: string | null;
  phone?: string | null;
  page: number;
  size: number;
};

export type GetMemberDetailsByGroupIdContent = {
  userId: string;
  email: string | null;
  name: string | null;
  phoneNumber: string | null;
  residenceStatus: RESIDENCE_STATUS_ENUM;
  serviceUsageCount: number | null;
  petCount: number | null;
  joinedAt: string | null;
  currentHouseUsageId: number | null;
};
export type GetMemberDetailsByGroupIdResponse = {
  content: GetMemberDetailsByGroupIdContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
};

export default async function getMemberDetailsByGroupId({
  pathParams,
  queryParams,
}: RequestParamsType<
  GetMemberDetailsByGroupIdPathParams,
  unknown,
  GetMemberDetailsByGroupIdQueryParams
>): Promise<APIResponse<GetMemberDetailsByGroupIdResponse>> {
  return apiClient.get<GetMemberDetailsByGroupIdResponse>(
    `/api/v1/groups/${pathParams?.groupId}/members/details`,
    { params: queryParams },
  );
}
