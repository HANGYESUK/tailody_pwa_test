import { Badge, Button, Input, Text } from "@repo/ui";
import Avatar from "@/components/common/Avatar.tsx";
import { ACTIVE_ENUM, Pet } from "@/pages/(manager)/(user)/petManage/type";
import { activeDisplay } from "@/pages/(manager)/(user)/petManage/utils/activeDisplay.ts";
import { statusDisplay } from "@/pages/(manager)/(user)/petManage/utils/ststusDisplay.ts";
import React, { ReactNode, useState } from "react";

interface BasicInfoProps {
  label: ReactNode;
  value: ReactNode;
}

const BasicInfo = ({ label, value }: BasicInfoProps) => {
  return (
    <div className="mb-2">
      <div className="mb-1">
        <Text size="sm" className="text-neutral-300">
          {label}
        </Text>
      </div>
      <div>
        <Text className="font-semibold text-neutral-400">{value}</Text>
      </div>
    </div>
  );
};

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
  const [isEditing, setIsEditing] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const handleAddClick = () => {
    setInputValue("");
    setIsEditing(true);
  };

  const handleEditClick = () => {
    setInputValue(descriptionValue ? String(descriptionValue) : "");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setInputValue("");
  };

  const handleSave = () => {
    // 여기에 저장 로직을 추가할 수 있습니다
    console.log("저장된 값:", inputValue);
    setIsEditing(false);
  };

  return (
    <div>
      <div className="mb-2 text-neutral-400">{label}</div>
      <div className="bg-neutral-50 py-1 px-2 ml-2 mt-2 text-sm text-neutral-500 mb-3 rounded">
        {value}
      </div>
      <div className="flex flex-col justify-between items-stretch ml-2 my-2">
        <div className="text-sm text-black font-medium">{descriptionLabel}</div>

        {isEditing ? (
          <div className="flex items-center gap-2 mt-2">
            <Input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="값을 입력하세요"
              autoFocus
            />
            <div className="flex items-center gap-2">
              <Button
                size="xs"
                variant="light"
                className="text-xs font-medium"
                onClick={handleSave}
              >
                저장
              </Button>
              <Button
                variant="secondary"
                size="xs"
                className="text-xs font-medium"
                onClick={handleCancel}
              >
                취소
              </Button>
            </div>
          </div>
        ) : (
          <>
            {descriptionValue ? (
              <div className="flex items-center gap-2">
                <div className="bg-neutral-50 py-1 px-2 ml-2 mt-2 text-sm text-neutral-500 mb-3 rounded">
                  {descriptionValue}
                </div>
                <Button
                  variant="secondary"
                  size="xs"
                  className="w-1/6 text-black text-xs font-medium"
                  aria-label="정보 수정"
                  onClick={handleEditClick}
                >
                  수정
                </Button>
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <Button
                  variant="secondary"
                  size="xs"
                  className="w-1/4 text-black text-xs font-medium"
                  aria-label="정보 추가"
                  onClick={handleAddClick}
                >
                  추가하기
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export interface PetInfoSectionProps {
  pet: Pet;
}

const PetInfoSection = ({ pet }: PetInfoSectionProps) => {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <Text variant="label" className="mb-6 text-black">
        반려동물 정보
      </Text>

      {/* 프로필 정보 */}
      <div className="flex items-start justify-between gap-3 pb-4 border-b border-gray-200">
        {/* 프로필 이미지 */}
        <div className="flex items-center gap-3">
          <Avatar
            image={
              pet.avatarUrl ||
              "https://i.pinimg.com/736x/56/6e/4c/566e4c68de2c9f06596fd24c11b45d40.jpg"
            }
            fallback={pet.name.charAt(0)}
          />
          <div className="flex flex-col items-center justify-start gap-2">
            {/* 이름과 품종 */}
            <div className="w-full flex-1 flex items-center justify-start gap-2 min-w-0">
              <div>
                <Text bold className="mb-1">
                  {pet.name}
                </Text>
              </div>
              <div>
                <Text size="xs" className="text-gray-500">
                  {pet.breed || "알 수 없음"}
                </Text>
              </div>
            </div>
            {/* 상태 배지들 */}
            <div className="w-full flex gap-1 items-center justify-start">
              <Badge
                className={`text-xs font-medium ${
                  pet.active === ACTIVE_ENUM.USAGE
                    ? "bg-success-50 text-success-600"
                    : "bg-neutral-300 text-white"
                }`}
              >
                {activeDisplay(pet.active)}
              </Badge>
              {pet.status && (
                <Text size="sm" className="text-blue-600 text-xs font-semibold">
                  {statusDisplay(pet.status)}
                </Text>
              )}
            </div>
          </div>
        </div>
        {/* 기본 정보 그리드 */}
        <div className="flex-1 grid grid-cols-2 ml-6">
          <BasicInfo label="보호자 이름" value={pet.name} />
          <BasicInfo
            label="생년월일"
            value={pet.registrationDate || "2023-01-15"}
          />
          <BasicInfo label="몸무게" value={pet.weight || "5.2kg"} />
          <BasicInfo label="최근 이용일자" value="2025.09.15" />
        </div>
      </div>

      <div className={"my-2"}>
        <Text className={"text-red-500 text-xs font-semibold"} size={"xs"}>
          관찰의견은 고객에게 노출되지 않습니다.
        </Text>
      </div>

      {/* 사회성 및 상황 */}
      <div className="grid grid-cols-2 gap-10 mx-4 mt-4">
        {/* 좌측 컬럼 */}
        <div>
          <Text bold className="text-lg mb-4 text-neutral-400">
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
          <Text bold className="text-lg mb-4 text-neutral-400">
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
    </div>
  );
};

export default PetInfoSection;
