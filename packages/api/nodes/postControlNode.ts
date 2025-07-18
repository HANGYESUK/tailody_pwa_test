import {
  APIResponse,
  COMMAND_ENUM,
  CONTROL_ENUM,
  RequestParamsType,
} from "@api/@types";
import { apiClient } from "@api/httpsClient";

export interface PostControlNodePathParams {
  nodeId: number;
}

export interface PostControlNodeBodyParams {
  controlType: CONTROL_ENUM;
  parameters?: {
    value?: number | boolean | null;
  };
}

export type PostControlNodeResponse = {
  commandId: number;
  controlType: CONTROL_ENUM;
  status: string;
  result: {};
  errorMessage: string;
  executedAt: string;
};

export default async function postControlNode({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PostControlNodePathParams,
  PostControlNodeBodyParams,
  unknown
>): Promise<APIResponse<PostControlNodeResponse>> {
  return apiClient.post<PostControlNodeResponse>(
    `/api/v1/nodes/${pathParams?.nodeId}/control`,
    bodyParams,
    {
      timeout: 15000,
    },
  );
}
