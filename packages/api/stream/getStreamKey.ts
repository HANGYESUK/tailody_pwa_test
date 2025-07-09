import { apiClient } from "../httpsClient";
import { APIResponse, RequestParamsType } from "@api/@types";

export type GetStreamKeyPathParams = {
  nodeId: number;
};

export type GetStreamKeyResponse = {
  streamKey: string;
  hlsUrl: string;
};

export default async function getStreamKey({
  pathParams,
}: RequestParamsType<GetStreamKeyPathParams, unknown, unknown>): Promise<
  APIResponse<GetStreamKeyResponse>
> {
  return apiClient.get<GetStreamKeyResponse>(
    `/api/v1/nodes/stream/play/${pathParams?.nodeId}`,
  );
}
