import { Badge, Button, Text } from "@repo/ui";
import * as React from "react";
import { ReactNode, useEffect, useState } from "react";
import { Bell, ChevronDown, ChevronUp, Home } from "lucide-react";
import useHeader from "@/hook/useHeader.ts";
import PetCard from "@/components/common/card/PetCard.tsx";
import {
  ACTIVE_ENUM,
  Pet,
  STATUS_ENUM,
} from "@/pages/(customer)/user/home/@types";
import { mockPets } from "@/pages/(manager)/(user)/petManage/mockData";
import Avatar from "@/components/common/Avatar.tsx";
import { useLocation, useNavigate } from "react-router";
import { useBottomNavStore } from "@/stores/useBottomNavStore.ts";

export interface DetailInfoProps {
  label: ReactNode;
  value: ReactNode;
  descriptionLabel?: ReactNode;
  descriptionValue?: ReactNode;
}

export const DetailInfo = ({
  label,
  value,
  descriptionLabel,
  descriptionValue,
}: DetailInfoProps) => {
  return (
    <div className={"text-left"}>
      <div className="mb-2 text-neutral-400">
        <Text bold className={"text-neutral-300 "}>
          {label}
        </Text>
      </div>
      <div className="bg-neutral-50 py-1 px-2 ml-2 mt-2 mb-3 rounded">
        <Text size={"sm"} bold className={"text-neutral-300 "}>
          {value}
        </Text>
      </div>
    </div>
  );
};

interface LocationInfo {
  name: string;
  address: string;
}

interface Schedule {
  입소일시: string;
  퇴소일시: string;
  이용시간: string;
}

const mockSchedule: Schedule = {
  입소일시: "2025.09.12. 09:00",
  퇴소일시: "2025.09.12. 13:00",
  이용시간: "출석",
};

const mockLocation: LocationInfo = {
  name: "이용중인 지점",
  address: "테일로디 강남점 / 서울 특별시 강남대로 3 2층",
};

// 유틸리티 함수
const getSpeciesKorean = (species: Pet["species"]): string => {
  switch (species) {
    case "dog":
      return "강아지";
    case "cat":
      return "고양이";
    case "etc":
      return "기타";
    default:
      return "알 수 없음";
  }
};

const getSexKorean = (sex: Pet["sex"]): string => {
  return sex === "M" ? "수컷" : "암컷";
};

const getStatusColor = (status?: STATUS_ENUM): string => {
  switch (status) {
    case STATUS_ENUM.REST:
      return "text-blue-600 bg-blue-50";
    case STATUS_ENUM.FEEDING:
      return "text-green-600 bg-green-50";
    case STATUS_ENUM.WALK:
      return "text-danger-600 bg-danger-50";
    default:
      return "text-gray-600 bg-gray-50";
  }
};

const getStatusText = (status?: STATUS_ENUM): string => {
  switch (status) {
    case STATUS_ENUM.REST:
      return "휴식중";
    case STATUS_ENUM.FEEDING:
      return "대기중";
    case STATUS_ENUM.WALK:
      return "산책중";
    default:
      return "일과중";
  }
};

const getActiveColor = (active: ACTIVE_ENUM): string => {
  return active === ACTIVE_ENUM.USAGE
    ? "text-green-600 bg-green-50"
    : "text-red-600 bg-red-50";
};

const formatLastSeen = (lastSeen?: string): string => {
  if (!lastSeen) return "정보 없음";
  const date = new Date(lastSeen);
  return date.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const CustomerHomePage = () => {
  const [isUsing, setIsUsing] = useState<boolean>(true);
  const [expandedPetId, setExpandedPetId] = useState<string | null>(null);
  const [selectedPetId, setSelectedPetId] = useState<string>("1");
  const location = useLocation();

  const navigate = useNavigate();

  const { updateHeaderShow } = useHeader();
  const { showBottomNavbar } = useBottomNavStore();

  // 이용 상태 토글
  const toggleUsageStatus = (): void => {
    setIsUsing(!isUsing);
    setExpandedPetId(null); // 상태 변경 시 상세 정보 닫기
  };

  // 카드 확장/축소 토글
  const toggleExpansion = (petId: string): void => {
    if (isUsing) {
      setExpandedPetId(expandedPetId === petId ? null : petId);
      setSelectedPetId(petId);
    }
  };

  // 활동 상태 토글
  const togglePetActive = (petId: string): void => {
    // 실제 구현에서는 서버 API 호출
    console.log(`Toggle active status for pet ${petId}`);
  };

  // 현재 선택된 펫 찾기
  const selectedPet = mockPets.find((pet) => pet.id === selectedPetId);

  useEffect(() => {
    updateHeaderShow(false);
  }, [updateHeaderShow]);

  useEffect(() => {
    showBottomNavbar();
  }, [location]);

  // 반려동물 카드 컴포넌트
  const PetCard: React.FC<{ pet: Pet }> = ({ pet }): JSX.Element => {
    const isExpanded = expandedPetId === pet.id;

    return (
      <div className="bg-white rounded-lg border border-gray-200 mb-4">
        <div
          onClick={() => toggleExpansion(pet.id)}
          className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
          aria-label={`${pet.name} 상세정보 ${isExpanded ? "닫기" : "열기"}`}
          aria-expanded={isExpanded}
        >
          <div className="flex items-center gap-2 space-x-3">
            <Avatar
              size={"xs"}
              image="https://i.pinimg.com/736x/56/6e/4c/566e4c68de2c9f06596fd24c11b45d40.jpg"
            />
            <div className="text-left">
              <div className="flex items-center space-x-2">
                <h3 className="font-semibold text-gray-900">{pet.name}</h3>
                <span className="text-sm text-gray-600">{pet.breed}</span>
              </div>
              <p className="text-sm text-gray-500">
                {getSpeciesKorean(pet.species)} · {getSexKorean(pet.sex)} ·{" "}
                {pet.age}세 · {pet.weight}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            {/* 상태 배지들 */}
            <div className="flex flex-col space-y-1">
              {pet.status && (
                <Badge className={`${getStatusColor(pet.status)}`}>
                  {getStatusText(pet.status)}
                </Badge>
              )}
            </div>
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" aria-hidden="true" />
            ) : (
              <ChevronDown
                className="w-5 h-5 text-gray-400"
                aria-hidden="true"
              />
            )}
          </div>
        </div>

        {/* 상세 정보 (확장 시 표시) */}
        {isExpanded && (
          <div className="grid grid-cols-2 gap-10 mx-4 my-2 text-left">
            {/* 좌측 컬럼 */}
            <div>
              <Text bold className="text-lg mb-4 ">
                사회성 및 상황
              </Text>

              <div className="space-y-6 ml-2 mt-2">
                <DetailInfo
                  label="공격성"
                  value="산책을 다른 강아지들과 잘 어울려서 지냅니다."
                  descriptionLabel="관찰 의견"
                />

                <DetailInfo
                  label="사교성"
                  value="산책을 다른 강아지들과 잘 어울려서 지냅니다."
                  descriptionLabel="관찰 의견"
                  descriptionValue="다른 강아지들을 향해 으르렁 거림 다수 발견."
                />

                <DetailInfo
                  label="활동성"
                  value="산책을 다른 강아지들과 잘 어울려서 지냅니다."
                  descriptionLabel="관찰 의견"
                  descriptionValue="다른 강아지들을 향해 으르렁 거림 다수 발견."
                />
              </div>
            </div>

            {/* 우측 컬럼 */}
            <div>
              <Text bold className="text-lg mb-4 ">
                건강 정보
              </Text>

              <div className="space-y-6 ml-2 mt-2">
                <DetailInfo
                  label="관절 질환"
                  value="산책을 다른 강아지들과 잘 어울려서 지냅니다."
                  descriptionLabel="관찰 의견"
                />

                <DetailInfo
                  label="피부 질환"
                  value="산책을 다른 강아지들과 잘 어울려서 지냅니다."
                  descriptionLabel="관찰 의견"
                  descriptionValue="다른 강아지들을 향해 으르렁 거림 다수 발견."
                />

                <DetailInfo
                  label="복용약"
                  value="산책을 다른 강아지들과 잘 어울려서 지냅니다."
                  descriptionLabel="관찰 의견"
                  descriptionValue="다른 강아지들을 향해 으르렁 거림 다수 발견."
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // 이용 정보 컴포넌트
  const UsageInfo: React.FC<{ schedule: Schedule }> = ({
    schedule,
  }): JSX.Element => (
    <div className="bg-white rounded-lg b text-left">
      <div className={"mb-4"}>
        <Text bold size={"lg"} className=" text-gray-900">
          이용정보
        </Text>
      </div>
      <div className="space-y-3 px-4">
        <div className="grid grid-cols-2 gap-4">
          <div className={"flex flex-col gap-1"}>
            <Text bold className=" text-neutral-700">
              입소 일시
            </Text>
            <Text className="text-sm text-neutral-500">
              {schedule.입소일시}
            </Text>
          </div>
          <div className={"flex flex-col gap-1"}>
            <Text bold className="text-gray-700">
              퇴소 일시
            </Text>
            <Text className="text-sm text-gray-600">{schedule.퇴소일시}</Text>
          </div>
        </div>
        <div className={"flex flex-col gap-1"}>
          <Text bold className="text-gray-700">
            이용시간
          </Text>
          <Text bold className="text-primary">
            퇴소 일시
          </Text>
        </div>
      </div>
    </div>
  );

  // 미이용 상태 화면
  const renderNoUsageScreen = (): JSX.Element => (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
      <div className="mb-8">
        <h2 className="text-xl font-medium text-gray-800 mb-2">
          이용중인 훈련이 없습니다.
        </h2>
        <p className="text-gray-500 text-sm">먼저 예약을 진행해 주세요.</p>
      </div>
      <Button
        size={"sm"}
        className={"w-1/2"}
        onClick={toggleUsageStatus}
        aria-label="호텔 예약하기"
      >
        호텔 예약하기
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* 헤더 */}
      <div className="mt-2 bg-white flex items-center justify-between">
        <Text bold className="text-primary text-2xl">
          tailody
        </Text>
        <div aria-label="알림" className="p-2">
          <Bell
            className="w-6 h-6 text-gray-600"
            aria-hidden="true"
            onClick={() => navigate("/customer/alert")}
          />
        </div>
      </div>
      {/* 메인 콘텐츠 */}
      {!isUsing ? (
        renderNoUsageScreen()
      ) : (
        <div className="space-y-4 mt-6">
          {/* 이용중인 지점 정보 */}
          <div className="bg-gray-100 rounded-lg p-3 flex items-center justify-start gap-2 space-x-2">
            <Home width={28} className="text-neutral-400" aria-hidden="true" />
            <div className={"flex flex-col items-start gap-2"}>
              <Text bold className="text-neutral-400">
                {mockLocation.name}
              </Text>
              <Text size={"sm"} className="font-semibold text-gray-500">
                {mockLocation.address}
              </Text>
            </div>
          </div>

          {/* 반려동물 관리 섹션 */}
          <div className={"text-left"}>
            <div className={"mb-4"}>
              <Text bold size={"lg"} className=" text-gray-900">
                반려동물 관리
              </Text>
            </div>
            <PetCard key={mockPets[0].id} pet={mockPets[0]} />
          </div>
          <UsageInfo schedule={mockSchedule} />
        </div>
      )}
    </div>
  );
};

export default CustomerHomePage;
