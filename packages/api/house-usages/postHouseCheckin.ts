import { apiClient, APIResponse } from "../httpsClient";
import { RequestParamsType } from "@common/types";

export interface PostHouseCheckinPathParams {
  groupId: string;
}

export interface PostHouseCheckinBodyParams {
  houseId: number;
  petIds: string[];
  userId: string;
  checkInTime: string;
  note: string;
}

export default async function postHouseCheckin({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PostHouseCheckinPathParams,
  PostHouseCheckinBodyParams,
  unknown
>) {
  return apiClient.post<APIResponse<null>>(
    `/api/v1/house-usages/groups/${pathParams?.groupId}/check-in`,
    {
      ...bodyParams,
    },
  );
}
