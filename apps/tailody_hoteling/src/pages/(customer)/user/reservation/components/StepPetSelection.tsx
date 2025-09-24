import React from "react";
import { Card, Button, Text } from "@repo/ui";
import { ChevronRight } from "lucide-react";
import { Pet } from "../@types";
import Avatar from "@/components/common/Avatar.tsx";

interface StepPetSelectionProps {
  pets: Pet[];
  selectedPet: Pet | null;
  onPetSelect: (pet: Pet) => void;
}

// 유틸리티 함수
const getSpeciesKorean = (species: Pet["species"]): string => {
  switch (species) {
    case "dog":
      return "강아지";
    case "cat":
      return "고양이";
    default:
      return "알 수 없음";
  }
};

const StepPetSelection: React.FC<StepPetSelectionProps> = ({
  pets,
  selectedPet,
  onPetSelect,
}) => {
  return (
    <div className="py-6 space-y-6">
      <div className="text-left mb-4">
        <Text variant="label" className="text-gray-900">
          호텔을 이용할 아이를 선택해주세요.
        </Text>
      </div>

      {pets.length === 0 ? (
        <div className="text-center space-y-4 py-12">
          <Text className="text-gray-500">등록된 반려동물이 없습니다</Text>
        </div>
      ) : (
        <div className="space-y-3">
          {pets.map((pet) => (
            <div
              className={`flex items-center gap-2 p-4 rounded-lg border ${selectedPet?.id === pet.id ? "border-2 border-primary" : "border-neutral-100"}`}
              onClick={() => onPetSelect(pet)}
            >
              <Avatar size={"sm"} image={pet.avatarUrl} />
              <div className="text-left">
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-gray-900">{pet.name}</h3>
                  <span className="text-sm text-gray-600">{pet.breed}</span>
                </div>
                <p className="text-sm text-gray-500">
                  {getSpeciesKorean(pet.species)} · {pet.sex} · {pet.age}세 ·{" "}
                  {pet.weight}
                </p>
              </div>
            </div>
          ))}

          <div className="flex justify-center items-center pt-4">
            <Button size={"sm"} className="rounded-lg w-1/2">
              반려동물 등록하기
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default StepPetSelection;
