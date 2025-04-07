import { apiClient } from "@/api/httpsClient";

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

export default async function postLogin({ bodyParams }: PostLoginParams) {
  return apiClient.post<PostLoginResponse>(`/api/v1/auth/login`, {
    ...bodyParams,
  });
}
