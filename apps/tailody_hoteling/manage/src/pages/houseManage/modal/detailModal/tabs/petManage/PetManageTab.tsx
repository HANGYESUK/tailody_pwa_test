import { Badge, Button, Card, Text } from "@repo/ui";
import React from "react";

// Mock 데이터
const mockCurrentPet = {
  name: "허이",
  type: "강아지",
  status: "입실" as const,
  checkinTime: "2025-09-15 10:34",
  checkoutTime: "2025-09-15 10:34",
  duration: "3시간 20분",
  profileImage: "🐕", // 임시 이모지
};

const mockOwnerInfo = {
  name: "홍길동",
  phone: "010-1234-5678",
  emergencyContact: "010-9876-5432",
  address: "서울특별시 강남구 논현 2동",
  roomNumber: "10회",
};

const mockStoredItems = [
  {
    id: "1",
    name: "간식류",
    category: "사료 간식",
    count: 3,
    description: "각종 아침 9시, 저녁 7시에 1회식 먹이기.",
  },
  {
    id: "2",
    name: "약품",
    category: "치료약(항후 3정)",
    count: 1,
    description: "",
  },
  {
    id: "3",
    name: "기타",
    category: "하네스",
    count: 1,
    description: "",
  },
];

const PetManageTab = () => {
  return (
    <div className="flex-col gap-2 min-h-full">
      {/* 상단 좌측: 현재 입실 반려동물 */}
      <Card className="p-6 mb-6">
        <div className="flex items-stretch justify-between gap-6">
          <div className={"flex-1"}>
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1">
                <Text variant="label" size="lg">
                  현재 입실 반려동물
                </Text>
              </div>
              <div>
                <Button variant="secondary" size="sm">
                  하우스 변경
                </Button>
              </div>
            </div>

            <div className="text-center">
              <div className="relative mx-auto pb-6 flex items-center justify-start gap-4 border-b border-gray-100">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                  <span className="text-3xl">
                    {mockCurrentPet.profileImage}
                  </span>
                </div>
                <div className="flex flex-col gap-2 items-start justify-center">
                  <Text bold>{mockCurrentPet.name}</Text>
                  <Text variant="secondary" size="sm">
                    {mockCurrentPet.type}
                  </Text>
                  <Badge status="success">{mockCurrentPet.status}</Badge>
                </div>
              </div>

              <div className="my-6 text-left">
                <div className={"flex items-center justify-between gap-2"}>
                  <div className="flex-col flex-1 justify-start items-center">
                    <div>
                      <Text size="sm" className="text-gray-600">
                        입실시간
                      </Text>
                    </div>
                    <div>
                      <Text size="sm" bold>
                        {mockCurrentPet.checkinTime}
                      </Text>
                    </div>
                  </div>

                  <div className="flex-col flex-1 justify-start items-start ">
                    <div>
                      <Text size="sm" className="text-gray-600">
                        퇴실시간
                      </Text>
                    </div>
                    <div>
                      <Text size="sm" bold>
                        {mockCurrentPet.checkoutTime}
                      </Text>
                    </div>
                  </div>
                  <div className="text-center bg-blue-50 rounded-lg p-3 mb-4">
                    <div>
                      <Text size="xs" className="text-blue-600 mb-1">
                        이용 시간
                      </Text>
                    </div>
                    <div>
                      <Text size="xl" bold className="text-blue-700">
                        {mockCurrentPet.duration}
                      </Text>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 w-1/4">
                <Button size="sm" className="flex-1" variant="destructive">
                  퇴실 처리
                </Button>
              </div>
            </div>
          </div>
          <div className={"flex-1 flex flex-col items-stretch"}>
            <div className="flex justify-end items-center mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <Text size="sm" className="text-gray-500">
                  데이터 업데이트 - 1분전
                </Text>
              </div>
            </div>

            <div className="flex-1 bg-gray-300 rounded-xl flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-16 h-16 bg-gray-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 002 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <Text size="sm" bold className="mb-1">
                    네트워크 연결 오류
                  </Text>
                </div>
                <div>
                  <Text size="xs">동영상이 로딩되지 않습니다</Text>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className={"flex items-stretch justify-between gap-6"}>
        {/* 하단 좌측: 사용자 정보 */}
        <Card className="p-6 flex-1 h-full">
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1">
              <Text variant="label" size="lg">
                사용자 정보
              </Text>
            </div>
            <div>
              <Button variant="secondary" size="sm">
                사용자 관리로 이동
              </Button>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
              <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                <span className="text-2xl">👤</span>
              </div>
              <div className="flex flex-col gap-1">
                <Text size="lg" bold>
                  {mockOwnerInfo.name}
                </Text>
                <Text size="sm" className="text-gray-600">
                  {mockOwnerInfo.phone}
                </Text>
              </div>
            </div>

            <div className={"flex flex-col gap-2"}>
              <div className="flex justify-between">
                <Text size="sm" className="text-gray-600">
                  비상연락처
                </Text>
                <Text size="sm" bold>
                  {mockOwnerInfo.emergencyContact}
                </Text>
              </div>

              <div className="flex justify-between">
                <Text size="sm" className="text-gray-600">
                  주거 이용 횟수
                </Text>
                <Text size="sm" bold>
                  {mockOwnerInfo.roomNumber}
                </Text>
              </div>

              <div className="flex flex-col gap-1">
                <Text size="sm" className="text-gray-600">
                  주소
                </Text>
                <Text size="sm" bold>
                  {mockOwnerInfo.address}
                </Text>
              </div>
            </div>
          </div>
        </Card>

        {/* 하단 우측: 보관 물품 */}
        <Card className="p-4 flex-1 flex flex-col max-h-full overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1">
              <Text variant="label" size="lg">
                보관 물품
              </Text>
            </div>
            <div>
              <Button variant="secondary" size="sm">
                사용자 관리로 이동
              </Button>
            </div>
          </div>

          <div className="flex-1 min-h-0 overflow-y-auto">
            <div className="space-y-3">
              {mockStoredItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-b-0"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">📦</span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <Text size="xs" bold>
                        {item.name}
                      </Text>
                      <Text size="xs" className="text-gray-600">
                        수량: {item.count}
                      </Text>
                    </div>

                    <Text size="xs" className="text-gray-600 mb-1">
                      {item.category}
                    </Text>

                    {item.description && (
                      <Text size="xs" className="text-gray-500 leading-relaxed">
                        {item.description}
                      </Text>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 p-3 bg-gray-50 rounded-lg flex-shrink-0">
              <Text size="xs" className="text-gray-600 leading-relaxed">
                특이사항
              </Text>
              <Text size="xs" className="text-gray-800 mt-1 leading-relaxed">
                각종 아침 9시, 저녁 7시에 1회식 먹이기. 노란쪽 간특은 취침시간에
                제공, 간식은 훈련 후에만 소량 제공.
              </Text>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PetManageTab;
