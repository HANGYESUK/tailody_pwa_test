export { default as deletePet } from "./deletePet";
export { default as getBreedList } from "./getBreedList";
export { default as getPetDetail } from "./getPetDetail";
export { default as getPetList } from "./getPetList";
export { default as postPetReplaceResidents } from "./postPetReplaceResidents";
export { default as postPetResidents } from "./postPetResidents";
export { default as postRegPet } from "./postRegPet";
export { default as putModiPet } from "./putModiPet";

export type { DeletePetResponse } from "./deletePet";
export type { GetBreedListResponse } from "./getBreedList";
export type { GetPetDetailParams, GetPetDetailResponse } from "./getPetDetail";
export type {
  GetPetListParams,
  PetList,
  GetPetListResponse,
} from "./getPetList";
export type {
  PostPetReplaceResidentsParams,
  PostPetReplaceResidentsResponse,
} from "./postPetReplaceResidents";
export type {
  PostPetResidentsParams,
  PostPetResidentsResponse,
} from "./postPetResidents";
export type { PostRegPetsParams, PostRegPetsResponse } from "./postRegPet";
export type {
  PutModifiedPetsParams,
  PutModifiedPetsResponse,
} from "./putModiPet";
