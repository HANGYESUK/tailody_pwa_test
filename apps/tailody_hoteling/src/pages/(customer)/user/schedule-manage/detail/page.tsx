import { Badge, Button, Text } from "@repo/ui";
import { ChevronDown, ChevronUp } from "lucide-react";
import { mockPets } from "@/pages/(customer)/user/mypage/mockData";
import { STATUS_ENUM, UsageHistory } from "@/pages/(customer)/user/mypage/type";
import useHeader from "@/hook/useHeader.ts";
import * as React from "react";
import { ReactNode, useEffect, useState } from "react";
import { Pet } from "@/pages/(customer)/user/home/@types";
import { useBottomNavStore } from "@/stores/useBottomNavStore.ts";
import ScheduleCancelModal from "@/pages/(customer)/user/schedule-manage/detail/ScheduleCancelModal.tsx";

interface DetailInfoProps {
  label: ReactNode;
  value: ReactNode;
  descriptionLabel?: ReactNode;
  descriptionValue?: ReactNode;
}

const DetailInfo = ({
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

interface PetCardProps {
  pet: Pet;
  isExpanded: boolean;
  toggleExpanded: () => void;
}

// 반려동물 카드 컴포넌트
const PetCard = ({ pet, isExpanded, toggleExpanded }: PetCardProps) => {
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

  return (
    <div className="bg-white rounded-lg border border-gray-200 mb-4">
      <div
        onClick={() => toggleExpanded()}
        className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
        aria-label={`${pet.name} 상세정보 ${isExpanded ? "닫기" : "열기"}`}
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-2 space-x-3">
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
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400" aria-hidden="true" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" aria-hidden="true" />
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

export interface ScheduleManageDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  history: UsageHistory | null;
}

const ScheduleManageDetailModal = ({
  isOpen,
  onClose,
  history,
}: ScheduleManageDetailModalProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);

  // 예약 취소 처리 함수
  const handleCancelSchedule = (reason: string) => {
    console.log("예약 취소 사유:", reason);
    // 여기서 실제 예약 취소 API 호출 등의 로직을 구현
    // 예: cancelScheduleAPI(history?.id, reason);
    alert(`예약이 취소되었습니다.\n사유: ${reason}`);
    setIsCancelModalOpen(false);
    onClose(); // 상세 모달도 닫기
  };

  const { hideBottomNavbar } = useBottomNavStore();

  const { updateHeaderShow } = useHeader();

  useEffect(() => {
    hideBottomNavbar();
    updateHeaderShow(false);
  }, [isOpen]);

  if (!history || !isOpen) return null;

  return (
    <div className="fixed inset-0 mt-14 z-50 bg-white">
      {/* 전체 컨테이너 */}
      <div className="flex flex-col h-full">
        {/* 스크롤 가능한 컨텐츠 영역 */}
        <div className="flex-1 overflow-y-auto mb-24">
          <div className="p-4 space-y-6 ">
            {/* 반려동물 정보 */}
            <PetCard
              pet={mockPets[0]}
              isExpanded={isExpanded}
              toggleExpanded={() => setIsExpanded(!isExpanded)}
            />

            {/* 이용정보 */}
            <div className="space-y-4">
              <Text variant="label" className="text-lg">
                이용정보
              </Text>

              <div className="bg-white rounded-lg">
                <div className="space-y-3 px-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className={"flex flex-col gap-1"}>
                      <Text bold className=" text-neutral-700">
                        이용상태
                      </Text>
                      <div>
                        <Badge
                          variant="default"
                          shape={"square"}
                          className="bg-success-50 text-success-400 text-xs"
                        >
                          이용완료
                        </Badge>
                      </div>
                    </div>
                    <div className={"flex flex-col gap-2"}>
                      <Text bold className="text-gray-700">
                        지점정보
                      </Text>
                      <Text className="text-sm text-gray-600">
                        {history.petName}
                      </Text>
                      <Button
                        variant="secondary"
                        size="xs"
                        className="w-1/2  font-medium rounded-md"
                        aria-label="문의하기"
                      >
                        문의하기
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className={"flex flex-col gap-1"}>
                      <Text bold className=" text-neutral-700">
                        입소 일시
                      </Text>
                      <Text className="text-sm text-neutral-500">
                        {history.checkInTime}
                      </Text>
                    </div>
                    <div className={"flex flex-col gap-1"}>
                      <Text bold className="text-gray-700">
                        퇴소 일시
                      </Text>
                      <Text className="text-sm text-gray-600">
                        {history.checkOutTime}
                      </Text>
                    </div>
                  </div>
                  <div className={"flex flex-col gap-1"}>
                    <Text bold className="text-gray-700">
                      이용시간
                    </Text>
                    <Text size={"2xl"} bold className="text-primary">
                      총 4시간
                    </Text>
                  </div>
                </div>
              </div>

              <div className={"flex flex-col gap-8 pt-8"}>
                <div>
                  <div className="mb-2">
                    <Text bold className=" text-neutral-700">
                      서비스 선택
                    </Text>
                  </div>

                  <div className="bg-gray-50 p-3 rounded-lg">
                    <Text className="text-sm">옴브 프리미엄 종합</Text>
                  </div>
                </div>

                <div>
                  <div className="mb-2">
                    <Text bold className=" text-neutral-700">
                      요구사항
                    </Text>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <Text className="text-sm">
                      산책을 다른 강아지들 함어놓고 따로 하지 말고, 긴장감이
                      심한 아이라 톤을 낮춰 대화 스트 부탁드립니다.
                    </Text>
                  </div>
                </div>

                <div>
                  <div className="mb-2">
                    <Text bold className=" text-neutral-700">
                      보관 물품
                    </Text>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <Text className="text-sm">
                      치킨캔 2개, 마른세이트칭크와 1개, 베리스도 1개
                    </Text>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            className="flex-1 px-4 pt-6 space-y-4 text-center"
            onClick={() => setIsCancelModalOpen(true)}
          >
            <Text bold className={"text-red-500 border-b border-danger-600"}>
              예약 취소하기
            </Text>
          </div>
        </div>

        {/* 하단 고정 버튼 영역 */}
        <div className="fixed bottom-0 left-0 right-0 p-4 max-w-md mx-auto">
          <Button size={"lg"} onClick={onClose} aria-label="상세보기 완료">
            완료
          </Button>
        </div>
      </div>

      {/* 예약 취소 모달 */}
      <ScheduleCancelModal
        isOpen={isCancelModalOpen}
        onClose={() => setIsCancelModalOpen(false)}
        onConfirm={handleCancelSchedule}
      />
    </div>
  );
};

export default ScheduleManageDetailModal;
