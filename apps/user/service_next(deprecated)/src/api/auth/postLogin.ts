import { apiClient, APIResponse } from "@/api/httpsClient";

export type PostLoginPayload = {
  email: string;
  password: string;
};

export type PostLoginResponse = {
  id: string;
  email: string;
  name: string;
  profileImageUrl: null | string;
  loginType: string;
  locale: string;
};

export default async function postLogin({ email, password }: PostLoginPayload) {
  return apiClient.post<APIResponse<PostLoginResponse>>(`/api/v1/auth/login`, {
    email,
    password,
  });
}
