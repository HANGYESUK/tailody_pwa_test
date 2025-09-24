import React from "react";
import { Card, Button, Text, Badge } from "@repo/ui";
import { Info } from "lucide-react";
import { House } from "../@types";

interface StepHouseSelectionProps {
  houses: House[];
  selectedHouse: string;
  onHouseSelect: (houseId: string) => void;
  onHouseDetailOpen: (house: House) => void;
}

const StepHouseSelection: React.FC<StepHouseSelectionProps> = ({
  houses,
  selectedHouse,
  onHouseSelect,
  onHouseDetailOpen,
}) => {
  return (
    <div className="py-6 space-y-6 text-left">
      <Text variant="label" className="text-gray-900">
        사용할 하우스를 선택해 주세요.
      </Text>

      <div className="space-y-3">
        {houses.map((house) => (
          <Card
            key={house.id}
            className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${selectedHouse === house.id ? "border-2 border-primary" : ""}`}
            onClick={() => onHouseSelect(house.id)}
            role="button"
            tabIndex={0}
            aria-label={`${house.name} 선택`}
          >
            <div className="flex items-start justify-between mb-2">
              <div className={"flex items-center gap-2"}>
                <Text bold>{house.name}</Text>
                <Info
                  className="w-4 h-4 text-gray-400"
                  onClick={(e) => {
                    e.stopPropagation();
                    onHouseDetailOpen(house);
                  }}
                  aria-label={`${house.name} 상세정보 보기`}
                />
              </div>
              <Badge variant="light" shape={"square"}>
                {house.type}
              </Badge>
            </div>

            <div className="space-y-1 text-xs text-gray-500">
              <div className="flex justify-between">
                <Text size={"xs"} className="text-neutral-400 mb-2">
                  최대 허용 사이즈
                </Text>
                <Text size={"xs"} className="text-neutral-400 mb-2">
                  {house.size}
                </Text>
              </div>
              <div className="flex justify-between">
                <Text size={"xs"} className="text-neutral-400 mb-2">
                  최대 체중 제한
                </Text>
                <Text size={"xs"} className="text-neutral-400 mb-2">
                  {house.maxWeight}
                </Text>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StepHouseSelection;
