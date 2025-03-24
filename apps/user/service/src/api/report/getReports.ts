import { apiClient } from "@/api/httpsClient";

export type GetReportsResponse = {
  id: string;
  displayName: string;
  downloadUrl: string;
  userId: string;
  startDate: string;
  endDate: string;
  nodeName: string;
  petName: string;
  retentionEndDate: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}[];

export default async function getReports() {
  return apiClient.get<GetReportsResponse>(`/api/v1/reports`);
}
