import React from "react";
import { Drawer, Button, Text, Badge } from "@repo/ui";
import { Home, Check, Percent } from "lucide-react";
import { House } from "../@types";

interface HouseInfoDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  house: House | null;
}

const HouseInfoDrawer: React.FC<HouseInfoDrawerProps> = ({
  isOpen,
  onClose,
  house,
}) => {
  if (!house) return null;

  const getFeatureDescription = (feature: string): string => {
    const descriptions = {
      "스마트 온도 조절": "서늘 유지와 모니터링이 가능합니다.",
      "노이즈 캔슬링": "외부 소음으로부터 차단된 아이만의 보금자리",
      "라이브 스트리밍":
        "24시간 라이브 스트리밍을 통해 저희와 상황 공유합니다.",
      "쾌적한 환경":
        "HEPA필터를 통한 알러지 시스템으로 쾌적한 환경을 제공합니다",
      "프리미엄 케어": "전담 매니저가 1:1로 케어합니다.",
    };
    return descriptions[feature as keyof typeof descriptions] || "";
  };

  return (
    <Drawer open={isOpen} onOpenChange={onClose} className="h-[90vh]">
      <div className="space-y-6">
        <div className="text-left space-y-4">
          <div className="text-center space-y-4">
            <Text variant="label" size="lg">
              하우스 정보
            </Text>
          </div>

          <div className="bg-gray-100 rounded-lg p-2">
            <div className="w-24 h-24 bg-gray-300 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <Home className="w-8 h-8 text-gray-500" />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-start gap-2">
              <Text variant="label" size="base" className={"text-neutral-500"}>
                {house.name}
              </Text>
              <Badge
                variant={"light"}
                className={"bg-orange-50 text-orange-500"}
                shape={"square"}
              >
                {house.type}
              </Badge>
            </div>
            <Text size={"sm"} className={"text-neutral-400"}>
              기종: 뮤트 스웨어 • {house.maxWeight}
            </Text>

            <Text size={"sm"} className={"text-neutral-400"}>
              {house.description}
            </Text>
          </div>
        </div>

        <div className="space-y-4">
          <Text variant="label" size="base">
            상세 기능
          </Text>

          <div className="space-y-3">
            {house.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg"
              >
                <div>
                  <Percent />
                </div>
                <div className="flex-1 flex flex-col items-start">
                  <Text className="font-medium">{feature}</Text>
                  <Text className="text-sm text-gray-600">
                    {getFeatureDescription(feature)}
                  </Text>
                </div>
                <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <Button
          className="w-full bg-orange-500 hover:bg-orange-600"
          onClick={onClose}
        >
          확인
        </Button>
      </div>
    </Drawer>
  );
};

export default HouseInfoDrawer;
