import { apiClient } from "../httpsClient";
import { APIResponse } from "@api/@types";

export type DeletePetResponse = null;

export default async function deletePet(
  petId: string,
): Promise<APIResponse<DeletePetResponse>> {
  return apiClient.delete<DeletePetResponse>(`/api/v1/pets/${petId}`);
}
