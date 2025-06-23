import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";
import { GetMyInfoResponse } from "@api/auth/getMyInfo";

export interface PostLoginParams {
  bodyParams: {
    email: string;
    password: string;
  };
}

export interface PostLoginResponse {
  id: string;
  email: string;
  name: string;
  profileImageUrl: null | string;
  loginType: string;
  locale: string;
}

export default async function postLogin({
  bodyParams,
}: PostLoginParams): Promise<APIResponse<PostLoginResponse>> {
  return apiClient.post<PostLoginResponse>(`/api/v1/auth/login`, {
    ...bodyParams,
  });
}
