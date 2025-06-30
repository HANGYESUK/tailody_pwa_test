import { apiClient } from "../../httpsClient";
import {
  APIResponse,
  BREED_ENUM,
  GENDER_ENUM,
  MEMBER_ROLE_ENUM,
  RequestParamsType,
  USER_ROLE_ENUM,
} from "@api/@types";
import getAdminUseGroupRequest from "@api/admin/usage-request/getAdminUseGroupRequest";

export type GetAdminUseGroupRequestDetailPathParams = {
  requestId: number;
};

export type GetAdminUseGroupRequestDetailResponse = {
  id: number;
  requester: {
    id: string;
    email: string;
    phoneNumber: string;
    name: string;
    emergencyContact: string;
    note: string;
    profileImageUrl: string;
    locale: string;
    status: string;
    role: MEMBER_ROLE_ENUM;
  };
  groupId: number;
  groupName: string;
  status: string;
  message: string;
  rejectReason: string;
  usageStartAt: string;
  usageEndAt: string;
  pets: [
    {
      id: string;
      name: string;
      birthDate: string;
      weight: number;
      gender: GENDER_ENUM;
      breed: {
        id: 0;
        type: BREED_ENUM;
        code: string;
        name: string;
        description: string;
      };
      profileImageUrl: string;
      desexualized: true;
    },
  ];
  updater: {
    id: string;
    email: string;
    phoneNumber: string;
    name: string;
    emergencyContact: string;
    note: string;
    profileImageUrl: string;
    locale: string;
    status: string;
    role: USER_ROLE_ENUM;
  };
  createdAt: string;
  updatedAt: string;
  cancellable: boolean;
  processable: boolean;
};
export default async function getAdminUseGroupRequestDetail({
  pathParams,
}: RequestParamsType<
  GetAdminUseGroupRequestDetailPathParams,
  unknown,
  unknown
>): Promise<APIResponse<GetAdminUseGroupRequestDetailResponse>> {
  return apiClient.get<GetAdminUseGroupRequestDetailResponse>(
    `/api/v1/groups/usages/${pathParams?.requestId}`,
  );
}
