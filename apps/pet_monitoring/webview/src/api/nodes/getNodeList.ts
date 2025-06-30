import { apiClient } from "@/api/httpsClient";

export type GetNodeListResponse = {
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
}[];

export default async function getNodeList() {
  return apiClient.get<GetNodeListResponse>(`/api/v1/nodes`);
}
