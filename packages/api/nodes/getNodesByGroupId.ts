import { apiClient } from "../httpsClient";
import {
  CONTROL_ENUM,
  HOUSE_SIZE_ENUM,
  HOUSE_STATUS_ENUM,
  PRODUCT_TYPE_ENUM,
} from "@api/@types/nodes";
import { METRIC_ENUM } from "@api/@types/metric";
import { UsageInfo } from "@api/@types/admin/user";
import { APIResponse, RequestParamsType } from "@common/types";

export type GetNodesByGroupIdPathParams = {
  groupId: number;
};

export type GetNodesByGroupIdQueryParams = {
  userName?: string;
  userPhone?: string | null;
  status?: HOUSE_STATUS_ENUM | null;
  occupied?: boolean | null;
};

export type NodesByGroupIdData = {
  id: number;
  serialNumber: string;
  name: string;
  sensors: [
    {
      id: number;
      metricType: METRIC_ENUM;
      description: string | null;
      displayName: string | null;
      enrolledAt: string;
      connected: boolean;
    },
  ];
  actuators: [
    {
      id: number;
      controlType: CONTROL_ENUM;
      description: string | null;
      displayName: string | null;
      enrolledAt: string;
      connected: boolean;
    },
  ];
  connected: boolean;
  house: {
    id: number;
    displayName: string;
    productType: PRODUCT_TYPE_ENUM;
    productSize: HOUSE_SIZE_ENUM;
    createdAt: string;
  };
  groupId: number;
  ownerId: string;
  createdAt: string;
  usageInfo: UsageInfo | null;
};

export type GetNodesByGroupIdResponse = NodesByGroupIdData[];

export default async function getNodesByGroupId({
  pathParams,
  queryParams,
}: RequestParamsType<
  GetNodesByGroupIdPathParams,
  unknown,
  GetNodesByGroupIdQueryParams
>): Promise<APIResponse<GetNodesByGroupIdResponse>> {
  return apiClient.get<GetNodesByGroupIdResponse>(
    `/api/v2/nodes/groups/${pathParams?.groupId}`,
    { params: queryParams },
  );
}
