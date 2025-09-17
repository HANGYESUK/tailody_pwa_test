export const getSpeciesLabel = (species: string) => {
  switch (species) {
    case "dog":
      return "강아지";
    case "cat":
      return "고양이";
    default:
      return "기타";
  }
};
