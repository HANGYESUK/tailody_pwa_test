import { apiClient } from "../../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";
import { GENDER_ENUM } from "@api/@types/pet";

export type PutAdminPetUpdatePathParams = {
  petId: string;
};

export type PutAdminPetUpdateBodyParams = {
  name: string;
  birthDate?: string;
  breedId: number;
  weight?: number;
  gender?: GENDER_ENUM;
  profileImageUrl?: string;
  desexualized?: boolean;
  ownerId?: string;
  residence?: {
    houseId?: number;
    checkInDate?: string;
  };
};

export type PutAdminPetUpdateResponse = {
  id: string;
  name: string;
  birthDate: string;
  breed: {
    id: number;
    type: string;
    code: string;
    name: string;
  };
  weight: number;
  gender: GENDER_ENUM;
  profileImageUrl: string;
  desexualized: boolean;
};

export default async function putAdminPetUpdate({
  pathParams,
  bodyParams,
}: RequestParamsType<
  PutAdminPetUpdatePathParams,
  PutAdminPetUpdateBodyParams,
  unknown
>): Promise<APIResponse<PutAdminPetUpdateResponse>> {
  return apiClient.put<PutAdminPetUpdateResponse>(
    `/admin/api/pets/${pathParams?.petId}`,
    {
      ...bodyParams,
    },
  );
}
