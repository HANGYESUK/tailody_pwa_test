import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";

export interface PostHouseCheckinPathParams {
  groupId: number;
}

export interface PostHouseCheckinBodyParams {
  houseId: number;
  petIds: string[];
  userId: string;
  checkInTime?: string;
  note: string;
}

export default async function postHouseCheckin({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PostHouseCheckinPathParams,
  PostHouseCheckinBodyParams,
  unknown
>): Promise<APIResponse<null>> {
  return apiClient.post<null>(
    `/api/v1/house-usages/groups/${pathParams?.groupId}/check-in`,
    {
      ...bodyParams,
    },
  );
}
