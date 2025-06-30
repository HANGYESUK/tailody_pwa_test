import { apiClient } from "../../httpsClient";
import { APIResponse, RequestParamsType } from "@common/types";

export type DeleteAdminPetPathParams = {
  petId: string;
};

export type DeleteAdminPetResponse = {};

export default async function deleteAdminPet({
  pathParams,
}: RequestParamsType<DeleteAdminPetPathParams, unknown, unknown>): Promise<
  APIResponse<DeleteAdminPetResponse>
> {
  return apiClient.post<DeleteAdminPetResponse>(
    `/admin/api/pets/${pathParams?.petId}`,
  );
}
