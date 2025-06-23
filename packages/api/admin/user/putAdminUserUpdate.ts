import { apiClient } from "../../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { STATUS_ENUM } from "@api/@types/notification";
import { USER_ROLE_ENUM, USER_STATUS_ENUM } from "@api/@types/admin/user";
import { GetUserListResponse } from "@api/admin";

export interface PutAdminUserUpdatePathParams {
  userId: string;
}

export interface PutAdminUserUpdateBodyParams {
  name: string;
  password: string;
  status: USER_STATUS_ENUM;
  role: USER_ROLE_ENUM;
  emergencyContact: string;
  note: string;
}

export interface PutAdminUserUpdateResponse {
  id: string;
  email: string;
  phoneNumber: string;
  name: string;
  emergencyContact: string;
  note: string;
  profileImageUrl: string;
  locale: string;
  status: USER_STATUS_ENUM;
  role: USER_ROLE_ENUM;
}

export default async function putAdminUserUpdate({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PutAdminUserUpdatePathParams,
  PutAdminUserUpdateBodyParams,
  unknown
>): Promise<APIResponse<PutAdminUserUpdateResponse>> {
  return apiClient.put<PutAdminUserUpdateResponse>(
    `/admin/api/users/${pathParams?.userId}`,
    {
      ...bodyParams,
    },
  );
}
