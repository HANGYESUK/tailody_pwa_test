import { apiClient } from "../../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { MEMBER_ROLE_ENUM } from "@api/@types/group";

export interface PostAdminUserCustomerBodyParams {
  name: string;
  phone: string;
  password: string;
  groupId: number;
  groupRole: MEMBER_ROLE_ENUM;
  email: string;
  emergencyContact?: string;
}

export interface PostAdminUserCustomerResponse {
  id: string;
  email: string;
  name: string;
  profileImageUrl: null | string;
  loginType: string;
  locale: string;
}

export default async function postAdminUserCustomer({
  bodyParams,
}: RequestParamsType<
  unknown,
  PostAdminUserCustomerBodyParams,
  unknown
>): Promise<APIResponse<PostAdminUserCustomerResponse>> {
  return apiClient.post<PostAdminUserCustomerResponse>(
    `/admin/api/users/customers`,
    {
      ...bodyParams,
    },
  );
}
