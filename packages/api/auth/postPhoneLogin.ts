import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export interface PostPhoneLoginParams {
  bodyParams: {
    phone: string;
    password: string;
  };
}

export interface PostPhoneLoginResponse {
  id: string;
  email: string;
  name: string;
  profileImageUrl: null | string;
  loginType: string;
  locale: string;
}

export default async function postPhoneLogin({
  bodyParams,
}: PostPhoneLoginParams): Promise<APIResponse<PostPhoneLoginResponse>> {
  return apiClient.post<PostPhoneLoginResponse>(`/api/v1/auth/login-by-phone`, {
    ...bodyParams,
  });
}
