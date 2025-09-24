import React from "react";
import { Text, Badge } from "@repo/ui";

const reservationProcess = [
  {
    title: "케어를 이용할 아이를 알려주세요.",
    description: "등록된 아이가 없다면 아이를 먼저 등록해 주세요.",
  },
  {
    title: " 이용할 지점을 선택해 주세요.",
    description:
      "원하는 지점을 기준으로 가장 가까운 지점이 우선 추천됩니다. 다른\n 지점을 이용하고 싶으시면 리스트를 변경해서 지점을 선택해 주세요.",
  },
  {
    title: "이용 정보를 입력해 주세요.",
    description: "반려동물, 이용시간의 정보를 입력해주세요.",
  },
  {
    title: "예약 확정을 알려드려요.",
    description: "예약하신 예약의 정보를 확인하고 예약을 확정해 드립니다.",
  },
];

const StepIntro: React.FC = () => {
  return (
    <div className="py-6 space-y-8 text-left">
      <div className="space-y-6 flex flex-col items-start  gap-4">
        {reservationProcess.map(({ title, description }, index) => {
          return (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Badge variant={"light"} size={"lg"} shape="square">
                  {`STEP ${index}`}
                </Badge>
              </div>
              <div>
                <Text variant="label" className="text-gray-900 mb-2">
                  {title}
                </Text>
                <Text className="text-gray-600 text-sm">{description}</Text>
              </div>
              <div className="flex justify-center py-4">
                <div className="w-24 h-24 bg-orange-200 rounded-full flex items-center justify-center">
                  🐕🐱
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepIntro;
