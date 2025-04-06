import { apiClient } from "@/api/httpsClient";

export interface GetFindEmailPayload {
  name: string;
}

export type GetFindEmailResponse = string[];

export default async function getFindEmail({ name }: GetFindEmailPayload) {
  return apiClient.get<GetFindEmailResponse>(`/api/v1/users/find-email`, {
    params: { name },
  });
}
