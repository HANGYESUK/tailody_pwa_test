import { apiClient } from "../../httpsClient";
import { RequestParamsType } from "@common/types";

export type DeleteAdminPetPathParams = {
  petId: string;
};

export type DeleteAdminPetResponse = {};

export default async function deleteAdminPet({
  pathParams,
}: RequestParamsType<DeleteAdminPetPathParams, unknown, unknown>) {
  return apiClient.post<DeleteAdminPetResponse>(
    `/admin/api/pets/${pathParams?.petId}`,
  );
}
