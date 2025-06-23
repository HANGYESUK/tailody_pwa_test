import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";

export interface PostRegNodeBodyParams {
  serialNumber: string;
  groupId: number;
  displayName: string;
}

export type PostRegNodeResponse = {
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

export default async function postRegNode({
  bodyParams,
}: RequestParamsType<unknown, PostRegNodeBodyParams, unknown>): Promise<
  APIResponse<PostRegNodeResponse>
> {
  return apiClient.post<PostRegNodeResponse>(`/api/v1/nodes`, bodyParams);
}
