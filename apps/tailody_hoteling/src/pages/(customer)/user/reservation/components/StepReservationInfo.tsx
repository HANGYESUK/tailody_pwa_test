import React, { useState } from "react";
import {
  Card,
  Button,
  Toggle,
  Text,
  DateInput,
  Select,
  Option,
  TextArea,
} from "@repo/ui";
import { Pet, ReservationData } from "../@types";
import Avatar from "@/components/common/Avatar.tsx";
import { ChevronDown, ChevronUp } from "lucide-react";
import { DetailInfo } from "@/pages/(customer)/user/home/page.tsx";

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

interface StepReservationInfoProps {
  pets: Pet[];
  reservationData: ReservationData;
  onReservationDataChange: (data: Partial<ReservationData>) => void;
  timeOptions: Option[];
}

const StepReservationInfo: React.FC<StepReservationInfoProps> = ({
  pets,
  reservationData,
  onReservationDataChange,
  timeOptions,
}) => {
  const [isExpanded, setExpanded] = useState(false);

  const handleDateChange = (date: Date | undefined, type: "start" | "end") => {
    onReservationDataChange({
      [type === "start" ? "startDate" : "endDate"]: date || null,
    });
  };

  const getFilteredTimeOptions = (isEndTime: boolean) => {
    if (isEndTime) {
      return timeOptions.filter(
        (option) =>
          timeOptions.findIndex((t) => t.value === option.value) >
          timeOptions.findIndex((t) => t.value === reservationData.startTime),
      );
    } else {
      return timeOptions.filter(
        (option) =>
          timeOptions.findIndex((t) => t.value === option.value) <
          timeOptions.findIndex((t) => t.value === reservationData.endTime),
      );
    }
  };

  const petInfo = reservationData.selectedPet;

  return (
    <div className="py-6 text-left">
      <Text variant="label" className="text-gray-900">
        이용하는 아이
      </Text>

      {!!petInfo && (
        <div className="bg-white rounded-lg border border-gray-200 mb-4">
          <div
            onClick={() => setExpanded(!isExpanded)}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            aria-label={`${petInfo.name} 상세정보 ${isExpanded ? "닫기" : "열기"}`}
            aria-expanded={isExpanded}
          >
            <div className="flex items-center gap-2 space-x-3">
              <Avatar size={"xs"} image={petInfo.avatarUrl} />
              <div className="text-left">
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-gray-900">
                    {petInfo.name}
                  </h3>
                  <span className="text-sm text-gray-600">{petInfo.breed}</span>
                </div>
                <p className="text-sm text-gray-500">
                  {getSpeciesKorean(petInfo.species)} · {petInfo.sex} ·{" "}
                  {petInfo.age}세 · {petInfo.weight}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {isExpanded ? (
                <ChevronUp
                  className="w-5 h-5 text-gray-400"
                  aria-hidden="true"
                />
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
      )}

      <div className="space-y-4">
        <Text variant="label" className="text-gray-900">
          이용정보를 입력해주세요.
        </Text>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
            <div className={"flex flex-col"}>
              <Text size={"lg"} bold className={"text-primary"}>
                하루만 이용
              </Text>
              <Text className="text-sm text-gray-400">
                당일만 이용하는 경우 체크해 주세요.
              </Text>
            </div>
            <Toggle
              checked={reservationData.isDayOnly}
              onCheckedChange={(checked) =>
                onReservationDataChange({ isDayOnly: checked })
              }
              variant="default"
              size="md"
              aria-label="하루만 이용 토글"
            />
          </div>

          <div className="space-y-4">
            <Text className="font-medium text-gray-900">이용 예정일</Text>

            {reservationData.isDayOnly ? (
              <div className="space-y-2">
                <Text className="text-sm text-gray-600">날짜</Text>
                <DateInput
                  placeholder="날짜를 선택해주세요"
                  onSelectDate={(date) => handleDateChange(date, "start")}
                  initialValue={reservationData.startDate || undefined}
                />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Text className="text-sm text-gray-600">시작일</Text>
                  <DateInput
                    placeholder="시작일"
                    onSelectDate={(date) => handleDateChange(date, "start")}
                    initialValue={reservationData.startDate || undefined}
                  />
                </div>
                <div className="space-y-2">
                  <Text className="text-sm text-gray-600">종료일</Text>
                  <DateInput
                    placeholder="종료일"
                    onSelectDate={(date) => handleDateChange(date, "end")}
                    initialValue={reservationData.endDate || undefined}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            <Text className="font-medium text-gray-900">이용 시간</Text>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Text className="text-sm text-gray-600">입실시간</Text>
                <Select
                  options={getFilteredTimeOptions(false)}
                  value={reservationData.startTime}
                  onValueChange={(value) =>
                    onReservationDataChange({ startTime: value })
                  }
                  placeholder="시간 선택"
                />
              </div>
              <div className="space-y-2">
                <Text className="text-sm text-gray-600">퇴실시간</Text>
                <Select
                  options={getFilteredTimeOptions(true)}
                  value={reservationData.endTime}
                  onValueChange={(value) =>
                    onReservationDataChange({ endTime: value })
                  }
                  placeholder="시간 선택"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <Text className="font-medium text-gray-900">요구사항</Text>
            <TextArea
              className="w-full h-24 border border-gray-200 rounded-lg resize-none"
              rows={5}
              value={reservationData.requirements}
              onChange={(e) =>
                onReservationDataChange({ requirements: e.target.value })
              }
              placeholder="매니저가 숙지해야 하는 정보를 입력해 주세요."
            />
          </div>

          <div className="space-y-2">
            <Text className="font-medium text-gray-900">보관 물품</Text>
            <TextArea
              className="w-full h-20 border border-gray-200 rounded-lg resize-none"
              rows={5}
              value={reservationData.additionalNotes}
              onChange={(e) =>
                onReservationDataChange({ additionalNotes: e.target.value })
              }
              placeholder="보관 물품을 입력해주세요."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepReservationInfo;
