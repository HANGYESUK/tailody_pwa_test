import { apiClient } from "@/api/httpsClient";

export type GetReportsResponse = {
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
};

export default async function getReports(url: string) {
  return apiClient.get<GetReportsResponse>(`/api/v1/reports${url}`);
}
