import { apiClient } from "../httpsClient";

export type DeletePetResponse = null;

export default async function deletePet(petId: string) {
  return apiClient.delete<DeletePetResponse>(`/api/v1/pets/${petId}`);
}
