import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";

export interface PutUpdateNodeBodyParams {
  groupId: number;
  displayName: string;
}

export interface PutUpdateNodePathParams {
  nodeId: number;
}

export type PutUpdateNodeResponse = {
  id: number;
  serialNumber: string;
  name: string;
  sensors: {
    id: number;
    metricType: string;
    description: string | null;
    displayName: string | null;
    enrolledAt: string;
    connected: boolean;
  }[];
  actuators: {
    id: number;
    controlType: string;
    description: string | null;
    displayName: string | null;
    enrolledAt: string;
    connected: boolean;
  }[];
  connected: boolean;
  house: {
    id: number;
    displayName: string;
    productType: string;
    productSize: string;
    createdAt: string;
  };
  createdAt: string;
};

export default async function putUpdateNode({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PutUpdateNodePathParams,
  PutUpdateNodeBodyParams,
  unknown
>): Promise<APIResponse<PutUpdateNodeResponse>> {
  return apiClient.put<PutUpdateNodeResponse>(
    `/api/v1/nodes/${pathParams?.nodeId}`,
    bodyParams,
  );
}
