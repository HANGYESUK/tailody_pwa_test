import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export interface PostEmailLoginParams {
  bodyParams: {
    email: string;
    password: string;
  };
}

export interface PostEmailLoginResponse {
  id: string;
  email: string;
  name: string;
  profileImageUrl: null | string;
  loginType: string;
  locale: string;
}

export default async function postEmailLogin({
  bodyParams,
}: PostEmailLoginParams): Promise<APIResponse<PostEmailLoginResponse>> {
  return apiClient.post<PostEmailLoginResponse>(`/api/v1/auth/login`, {
    ...bodyParams,
  });
}
