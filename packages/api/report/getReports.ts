import { apiClient } from "../httpsClient";
import { APIResponse } from "@common/types";

export interface GetReportsParams {
  queryParams?: {
    displayName?: string;
    startDate: string;
    endDate: string;
    page: number;
    size: number;
  };
}

export interface GetReportsResponse {
  content: {
    id: string;
    displayName: string;
    downloadUrl: string;
    userId: string;
    startDate: string;
    endDate: string;
    nodeName: string;
    retentionEndDate: string;
    status: string;
    createdAt: string;
    updatedAt: string;
  }[];
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  totalElements: number;
  first: boolean;
  last: boolean;
}

export default async function getReports({
  queryParams,
}: GetReportsParams): Promise<APIResponse<GetReportsResponse>> {
  return apiClient.get<GetReportsResponse>("/api/v1/reports", {
    params: { ...queryParams },
  });
}
