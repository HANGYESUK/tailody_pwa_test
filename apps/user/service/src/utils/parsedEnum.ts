import { GENDER_ENUM } from "@/api/pets/postRegPet.ts";

export const parsedGenderEnum = (enumValue: GENDER_ENUM) => {
  switch (enumValue) {
    case GENDER_ENUM.MALE:
      return "수컷";
    case GENDER_ENUM.FEMALE:
      return "암컷";
    default:
      "-";
  }
};
