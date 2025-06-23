import { apiClient } from "../httpsClient";
import { APIResponse, METRIC_ENUM } from "@api/@types";

export interface GetNodeDetailParams {
  pathParams: {
    nodeId: string;
  };
}

export type GetNodeDetailResponse = {
  id: number;
  serialNumber: string;
  name: string;
  connected: boolean;
  denied: boolean;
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
    controlType: string;
    description: string | null;
    displayName: string | null;
    enrolledAt: string;
    connected: boolean;
  }[];
  house: {
    id: number;
    displayName: string;
    productType: string;
    productSize: string;
    createdAt: string;
    residents: {
      id: string;
      name: string;
      birthDate: string;
      weight: number;
      gender: string;
      breed: {
        id: number;
        type: string;
        code: string;
        name: string;
        description: string;
      };
      profileImageUrl: string;
    }[];
  };
  createdAt: string;
  updatedAt: string;
};

export default async function getNodeDetail({
  pathParams,
}: GetNodeDetailParams): Promise<APIResponse<GetNodeDetailResponse>> {
  return apiClient.get<GetNodeDetailResponse>(
    `/api/v1/nodes/${pathParams.nodeId}`,
  );
}
