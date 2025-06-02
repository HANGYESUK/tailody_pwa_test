import { apiClient, APIResponse } from "../httpsClient";
import { RequestParamsType } from "@common/types";
import { GetFindEmailQueryParamsType } from "@api/auth";

export interface PostHouseCheckoutPathParams {
  groupId: string;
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
>) {
  return apiClient.post<APIResponse<null>>(
    `/api/v1/house-usages/groups/${pathParams?.groupId}/check-out`,
    {
      ...bodyParams,
    },
  );
}
