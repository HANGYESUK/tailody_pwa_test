import { apiClient } from "../../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { USER_ROLE_ENUM, USER_STATUS_ENUM } from "@api/@types/admin/user";

export type GetUserListQueryParamsType = {
  name: string;
  status: string;
  email: string;
  pageable: {
    page: number;
    size: number;
    sort: string[];
  };
};

export type GetUserListResponseContent = {
  id: string;
  email: string;
  phoneNumber: string;
  name: string;
  profileImageUrl: string;
  loginType: string;
  locale: string;
  status: USER_STATUS_ENUM;
  role: USER_ROLE_ENUM;
};

export type GetUserListResponse = {
  content: GetUserListResponseContent[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: true;
  last: true;
};

export default async function getAdminUserList({
  queryParams,
}: RequestParamsType<unknown, unknown, GetUserListQueryParamsType>): Promise<
  APIResponse<GetUserListResponse>
> {
  return apiClient.get<GetUserListResponse>(`/admin/api/users`, {
    params: queryParams,
  });
}
