import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";

export interface PostHouseCheckoutPathParams {
  groupId: number;
}

export interface PostHouseCheckoutBodyParams {
  usageIds: number[];
}

export default async function postHouseCheckout({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PostHouseCheckoutPathParams,
  PostHouseCheckoutBodyParams,
  unknown
>): Promise<APIResponse<null>> {
  return apiClient.post<null>(
    `/api/v1/house-usages/groups/${pathParams?.groupId}/check-out`,
    {
      ...bodyParams,
    },
  );
}
