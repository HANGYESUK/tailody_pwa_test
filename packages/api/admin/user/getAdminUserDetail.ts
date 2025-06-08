import { apiClient } from "../../httpsClient";
import { RequestParamsType } from "@common/types";
import { USER_STATUS_ENUM } from "@api/@types/admin/user";

export type GetAdminUserDetailPathParams = {
  userId: string;
};

export type GetAdminUserDetailResponse = {
  id: string;
  email: string;
  phoneNumber: string;
  name: string;
  emergencyContact: string;
  note: string;
  profileImageUrl: string;
  locale: string;
  status: USER_STATUS_ENUM;
};

export default async function getAdminUserDetail({
  pathParams,
}: RequestParamsType<GetAdminUserDetailPathParams, unknown, unknown>) {
  return apiClient.get<GetAdminUserDetailResponse>(
    `/admin/api/users/${pathParams?.userId}`,
  );
}
