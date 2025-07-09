import { apiClient } from "../httpsClient";
import {
  CONTROL_ENUM,
  HOUSE_SIZE_ENUM,
  PRODUCT_TYPE_ENUM,
} from "@api/@types/nodes";
import { METRIC_ENUM } from "@api/@types/metric";
import { UsageInfo } from "@api/@types/admin/user";
import { APIResponse } from "@api/@types";

export type GetNodeDetailByGroupIdParams = {
  pathParams: {
    nodeId: number;
  };
  queryParams?: {
    groupId: number;
  };
};

export type GetNodeDetailByGroupIdResponse = {
  id: number;
  serialNumber: string;
  streamingUrl?: string | null;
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

export default async function getNodeDetailByGroupId({
  pathParams,
  queryParams,
}: GetNodeDetailByGroupIdParams): Promise<
  APIResponse<GetNodeDetailByGroupIdResponse>
> {
  return apiClient.get<GetNodeDetailByGroupIdResponse>(
    `/api/v2/nodes/${pathParams.nodeId}`,
    { params: queryParams },
  );
}
