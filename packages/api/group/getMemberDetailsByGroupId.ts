import { apiClient } from "../httpsClient";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";
import { RequestParamsType } from "@common/types";
import { RESIDENCE_STATUS_ENUM } from "@api/@types/nodes";

export type GetMemberDetailsByGroupIdPathParams = {
  groupId: string;
};

export type GetMemberDetailsByGroupIdQueryParams = {
  role: MEMBER_ROLE_ENUM;
  name?: string;
  phone?: string;
  page?: number;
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
  currentHouseUsageId: string | null;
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
>) {
  return apiClient.get<GetMemberDetailsByGroupIdResponse>(
    `/api/v1/groups/${pathParams?.groupId}/members/details`,
    { params: queryParams },
  );
}
