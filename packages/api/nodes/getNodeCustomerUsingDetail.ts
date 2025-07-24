import { apiClient } from "../httpsClient";
import {
  APIResponse,
  CONTROL_ENUM,
  HOUSE_SIZE_ENUM,
  METRIC_ENUM,
  PRODUCT_TYPE_ENUM,
  RequestParamsType,
} from "@api/@types";

export interface GetNodeCustomerUsingDetailPathParams {
  nodeId: number;
}

export type GetNodeCustomerUsingDetailResponse = {
  id: number;
  serialNumber: string;
  name: string;
  sensors: {
    id: number;
    metricType: METRIC_ENUM;
    description: string | null;
    displayName: string | null;
    enrolledAt: string;
    connected: boolean;
  }[];
  actuators: {
    id: number;
    controlType: CONTROL_ENUM;
    description: string | null;
    displayName: string | null;
    enrolledAt: string;
    connected: boolean;
  }[];
  connected: boolean;
  house: {
    id: number;
    displayName: string;
    productType: PRODUCT_TYPE_ENUM;
    productSize: HOUSE_SIZE_ENUM;
    createdAt: string;
  };
  groupId: number;
  streamingUrl: string;
  createdAt: string;
  usageInfo: {
    id: number;
    userInfo: {
      id: string;
      name: string;
      email: string | null;
      phoneNumber: string;
    };
    pet: {
      id: string;
      name: string;
      age: number;
      breed: string;
    };
    checkInTime: string;
  };
};

export default async function getNodeCustomerUsingDetail({
  pathParams,
}: RequestParamsType<
  GetNodeCustomerUsingDetailPathParams,
  unknown,
  unknown
>): Promise<APIResponse<GetNodeCustomerUsingDetailResponse>> {
  return apiClient.get<GetNodeCustomerUsingDetailResponse>(
    `/api/v2/nodes/${pathParams?.nodeId}`,
  );
}
