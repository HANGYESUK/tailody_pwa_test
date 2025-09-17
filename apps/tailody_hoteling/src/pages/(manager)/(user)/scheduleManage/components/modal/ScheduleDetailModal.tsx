import React, { ReactNode, useEffect, useMemo, useState } from "react";
import {
  Badge,
  Button,
  DateInput,
  Modal,
  Select,
  Text,
  TextArea,
} from "@repo/ui";
import { ChevronDown, ChevronUp } from "lucide-react";
import {
  SCHEDULE_STATUS_ENUM,
  ScheduleData,
  STATUS_LABELS,
} from "@/pages/(manager)/(user)/scheduleManage/types.ts";
import { ScheduleStatusColor } from "@/pages/(manager)/(user)/scheduleManage/util/scheduleStatusColor.ts";
import CancelModal from "@/pages/(manager)/(user)/scheduleManage/components/modal/CancelModal.tsx";

// ===== 타입 정의 =====
type Pet = {
  id: string;
  name: string;
  species: "dog" | "cat" | "etc";
  breed: string;
  age: number;
  sex: "M" | "F";
  size: "small" | "medium" | "large";
  personality: string[];
  healthInfo: string[];
  avatarUrl?: string;
};

// ===== Mock 데이터 =====
const mockPets: Pet[] = [
  {
    id: "1",
    name: "뭉이",
    species: "dog",
    breed: "포메라니안",
    age: 3,
    sex: "M",
    size: "small",
    personality: ["활발함", "친화적"],
    healthInfo: ["예방접종 완료", "특이사항 없음"],
    avatarUrl:
      "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: "2",
    name: "나비",
    species: "cat",
    breed: "러시안블루",
    age: 2,
    sex: "F",
    size: "medium",
    personality: ["조용함", "독립적"],
    healthInfo: ["중성화 완료", "알레르기 있음"],
    avatarUrl:
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: "3",
    name: "초코",
    species: "dog",
    breed: "골든리트리버",
    age: 5,
    sex: "M",
    size: "large",
    personality: ["온순함", "활발함"],
    healthInfo: ["관절염 치료중", "정기검진 필요"],
    avatarUrl:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?w=100&h=100&fit=crop&crop=face",
  },
];

const personalityOptions = [
  { value: "활발함", label: "활발함" },
  { value: "온순함", label: "온순함" },
  { value: "친화적", label: "친화적" },
  { value: "조용함", label: "조용함" },
  { value: "독립적", label: "독립적" },
  { value: "겁이많음", label: "겁이많음" },
];

const healthOptions = [
  { value: "예방접종 완료", label: "예방접종 완료" },
  { value: "중성화 완료", label: "중성화 완료" },
  { value: "특이사항 없음", label: "특이사항 없음" },
  { value: "알레르기 있음", label: "알레르기 있음" },
  { value: "관절염 치료중", label: "관절염 치료중" },
  { value: "정기검진 필요", label: "정기검진 필요" },
];

const sizeOptions = [
  { value: "small", label: "소형" },
  { value: "medium", label: "중형" },
  { value: "large", label: "대형" },
];

interface DetailInfoProps {
  label: ReactNode;
  value: ReactNode;
}

const DetailInfo = ({ label, value }: DetailInfoProps) => {
  const [isExpand, setIsExpand] = useState(false);

  return (
    <div
      className={"w-full flex flex-col items-start gap-4 cursor-pointer"}
      onClick={() => setIsExpand((prev) => !prev)}
    >
      <div className="w-full flex items-center justify-between gap-4">
        <div className="text-neutral-400">{label}</div>
        <div>
          {isExpand ? <ChevronUp width={20} /> : <ChevronDown width={20} />}
        </div>
      </div>
      {isExpand && (
        <div className="bg-neutral-50 py-1 px-2 ml-2 text-xs text-neutral-500 mb-2 rounded">
          {value}
        </div>
      )}
    </div>
  );
};

export interface ScheduleDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: ScheduleData) => void;
  initialData?: ScheduleData;
}

const ScheduleDetailModal = ({
  isOpen,
  onClose,
  onSave,
  initialData,
}: ScheduleDetailModalProps) => {
  // ===== 상태 관리 =====
  const [formData, setFormData] = useState<ScheduleData>({
    customerName: "",
    customerPhone: "",
    petId: "",
    status: SCHEDULE_STATUS_ENUM.WAITING,
    startDate: null,
    endDate: null,
    startTime: { hour: 15, minute: 0 },
    endTime: { hour: 18, minute: 0 },
    totalHours: 0,
    requirements: "",
    storedItems: "",
    ...initialData,
  });

  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  const [showCancelModal, setShowCancelModal] = useState(false);

  // ===== 선택된 반려동물 정보 업데이트 =====
  useEffect(() => {
    if (formData.petId) {
      const pet = mockPets.find((p) => p.id === formData.petId);
      setSelectedPet(pet || null);
    } else {
      setSelectedPet(null);
    }
  }, [formData.petId]);

  // ===== 총 이용시간 계산 =====
  const calculateTotalHours = useMemo(() => {
    if (!formData.startDate || !formData.endDate) return 0;

    const startDateTime = new Date(formData.startDate);
    startDateTime.setHours(formData.startTime.hour, formData.startTime.minute);

    const endDateTime = new Date(formData.endDate);
    endDateTime.setHours(formData.endTime.hour, formData.endTime.minute);

    const diffMs = endDateTime.getTime() - startDateTime.getTime();
    const diffHours = diffMs / (1000 * 60 * 60);

    return Math.max(0, diffHours);
  }, [
    formData.startDate,
    formData.endDate,
    formData.startTime,
    formData.endTime,
  ]);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, totalHours: calculateTotalHours }));
  }, [calculateTotalHours]);

  // ===== 이벤트 핸들러 =====
  const handleInputChange = (field: keyof ScheduleData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleTimeChange = (
    type: "start" | "end",
    timeType: "hour" | "minute",
    value: number,
  ) => {
    const field = type === "start" ? "startTime" : "endTime";
    setFormData((prev) => ({
      ...prev,
      [field]: { ...prev[field], [timeType]: value },
    }));
  };

  const handleSave = () => {
    onSave(formData);
    onClose();
  };

  const handleCancel = () => {
    setShowCancelModal(true);
  };

  // ===== 시간 선택 옵션 생성 =====
  const timeOptions = {
    hours: Array.from({ length: 24 }, (_, i) => ({
      value: i.toString(),
      label: `${i}시`,
    })),
    minutes: Array.from({ length: 60 }, (_, i) => ({
      value: i.toString(),
      label: `${i}분`,
    })),
  };

  return (
    <Modal
      open={isOpen}
      onOpenChange={onClose}
      title="일정 정보"
      customSize
      width="800px"
      height="90vh"
      primaryButton={
        <Button onClick={handleSave} size="md" className="px-8">
          입소
        </Button>
      }
      secondaryButton={
        <Button
          onClick={() => onClose()}
          variant="secondary"
          size="md"
          className="px-8"
        >
          닫기
        </Button>
      }
    >
      <div className="p-6 space-y-6 max-h-full overflow-y-auto">
        {/* 일정 상태 */}
        <div className="flex-1 rounded-lg bg-white">
          <div className={"border-b border-gray-200"}>
            <Text variant="label" size="base">
              일정 상태
            </Text>
          </div>
          <div className="w-full p-2 mb-4">
            <Badge className={ScheduleStatusColor(formData.status)}>
              {STATUS_LABELS[formData.status]}
            </Badge>
          </div>
        </div>
        <div className={"flex items-start justify-start gap-2"}>
          {/* 고객 정보 */}
          <div className="flex-1 rounded-lg bg-white">
            <div className={"border-b border-gray-200 mb-4"}>
              <Text variant="label" size="base">
                고객 정보
              </Text>
            </div>

            <div className="w-full p-4 flex items-center justify-start gap-8">
              <div className="flex flex-col space-y-1">
                <Text size="sm" bold>
                  이름
                </Text>
                <Text size="sm" className="font-medium">
                  {formData.customerName}
                </Text>
              </div>
              <div className="flex flex-col space-y-1">
                <Text size="sm" bold>
                  연락처
                </Text>
                <Text size="sm" className="font-medium">
                  {formData.customerPhone}
                </Text>
              </div>
            </div>
            <div className={"w-1/4"}>
              <Button
                variant={"secondary"}
                size={"xs"}
                className={"rounded-lg"}
              >
                <Text size="sm" bold className={"text-neutral-400"}>
                  채팅하기
                </Text>
              </Button>
            </div>
          </div>

          {/* 반려동물 정보 */}
          <div className="flex-1 rounded-lg bg-white">
            <div className={"border-b border-gray-200 mb-4"}>
              <Text variant="label" size="base">
                반려동물 정보
              </Text>
            </div>

            {/* 선택된 반려동물 정보 표시 */}
            <div className={"flex flex-col items-center justify-between"}>
              <div className="w-full p-4 flex items-center justify-between gap-4">
                <div className="flex flex-col space-y-1">
                  <Text size="sm" bold>
                    이름
                  </Text>
                  <Text size="sm" className="font-medium">
                    {selectedPet?.name || "-"}
                  </Text>
                </div>
                <div className="flex flex-col space-y-1">
                  <Text size="sm" bold>
                    반려동물 사이즈
                  </Text>
                  <Text size="sm" className="font-medium">
                    {selectedPet
                      ? selectedPet?.size === "small"
                        ? "소형"
                        : selectedPet?.size === "medium"
                          ? "중형"
                          : "대형"
                      : "-"}
                  </Text>
                </div>
                <div className="flex flex-col space-y-1">
                  <Text size="sm" bold>
                    품종
                  </Text>
                  <Text size="sm" className="font-medium">
                    {selectedPet?.breed || "-"}
                  </Text>
                </div>
                <div className="flex flex-col space-y-1">
                  <Text size="sm" bold>
                    나이
                  </Text>
                  <Text size="sm" className="font-medium">
                    {`${selectedPet ? `${selectedPet.age} 살` : "-"}`}
                  </Text>
                </div>
              </div>

              <div
                className={"w-full p-4 flex items-start justify-between gap-4"}
              >
                {/* 사회성 및 성향 */}
                <div className="flex-1 rounded-lg bg-white">
                  <div className="mb-2">
                    <Text bold>사회성 및 성향</Text>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <DetailInfo
                      label={
                        <Text
                          size="xs"
                          bold
                          className="font-medium text-neutral-400"
                        >
                          행동 특성
                        </Text>
                      }
                      value={"이상함"}
                    />
                    <DetailInfo
                      label={
                        <Text
                          size="xs"
                          bold
                          className="font-medium text-neutral-400"
                        >
                          사교성
                        </Text>
                      }
                      value={"이상함"}
                    />
                    <DetailInfo
                      label={
                        <Text
                          size="xs"
                          bold
                          className="font-medium text-neutral-400"
                        >
                          활동성
                        </Text>
                      }
                      value={"이상함"}
                    />
                  </div>
                </div>

                {/* 건강 정보 */}
                <div className="flex-1 rounded-lg bg-white">
                  <Text bold>건강 정보</Text>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <DetailInfo
                      label={
                        <Text
                          size="xs"
                          bold
                          className="font-medium text-neutral-400"
                        >
                          활동 정보
                        </Text>
                      }
                      value={"이상함"}
                    />

                    <DetailInfo
                      label={
                        <Text
                          size="xs"
                          bold
                          className="font-medium text-neutral-400"
                        >
                          비뇨 정보
                        </Text>
                      }
                      value={"이상함"}
                    />

                    <DetailInfo
                      label={
                        <Text
                          size="xs"
                          bold
                          className="font-medium text-neutral-400"
                        >
                          활동 정보
                        </Text>
                      }
                      value={"이상함"}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 이용 정보 */}
        <div className="rounded-lg bg-white mt-8">
          <div className={"border-b border-gray-200 mb-4"}>
            <Text variant="label" size="base">
              이용 정보
            </Text>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 gap-8">
            {/* 이용시작 날짜 */}
            <div className="space-y-4">
              <Text size="sm" bold>
                이용시작 날짜
              </Text>
              <DateInput
                onSelectDate={(date) => handleInputChange("startDate", date)}
                value={formData.startDate?.toISOString()}
                initialValue={formData.startDate || new Date()}
                placeholder="날짜를 선택하세요"
              />
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <Text size="sm" bold>
                    시간
                  </Text>
                  <Select
                    value={formData.startTime.hour.toString()}
                    onValueChange={(value) =>
                      handleTimeChange("start", "hour", parseInt(value))
                    }
                    options={timeOptions.hours}
                  />
                </div>
                <div className="space-y-2">
                  <Text size="sm" bold>
                    분
                  </Text>
                  <Select
                    value={formData.startTime.minute.toString()}
                    onValueChange={(value) =>
                      handleTimeChange("start", "minute", parseInt(value))
                    }
                    options={timeOptions.minutes.filter((_, i) => i % 5 === 0)}
                  />
                </div>
                <div className="space-y-2 mt-2">
                  <Text size="sm" bold>
                    하우스 종류
                  </Text>
                  <Select
                    value={formData.startTime.minute.toString()}
                    onValueChange={(value) =>
                      handleTimeChange("start", "minute", parseInt(value))
                    }
                    options={timeOptions.minutes.filter((_, i) => i % 5 === 0)}
                  />
                </div>
                {/* 총 이용시간 표시 */}
                <div className={"ml-4 mt-2"}>
                  <div className="flex flex-col items-start justify-between">
                    <Text size="sm" bold>
                      총 이용시간
                    </Text>
                    <Text size="xl" bold className={"text-primary"}>
                      {Math.floor(formData.totalHours)}시간{" "}
                      {Math.round((formData.totalHours % 1) * 60)}분
                    </Text>
                  </div>
                </div>
              </div>
            </div>

            {/* 이용종료 날짜 */}
            <div className="space-y-4">
              <Text size="sm" bold>
                이용종료 날짜
              </Text>
              <DateInput
                onSelectDate={(date) => handleInputChange("endDate", date)}
                value={formData.endDate?.toISOString()}
                initialValue={formData.endDate || new Date()}
                placeholder="날짜를 선택하세요"
              />
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-2">
                  <Text size="sm" bold>
                    시간
                  </Text>
                  <Select
                    value={formData.endTime.hour.toString()}
                    onValueChange={(value) =>
                      handleTimeChange("end", "hour", parseInt(value))
                    }
                    options={timeOptions.hours}
                  />
                </div>
                <div className="space-y-2">
                  <Text size="sm" bold>
                    분
                  </Text>
                  <Select
                    value={formData.endTime.minute.toString()}
                    onValueChange={(value) =>
                      handleTimeChange("end", "minute", parseInt(value))
                    }
                    options={timeOptions.minutes.filter((_, i) => i % 5 === 0)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 추가 정보 */}
        <div className="rounded-lg bg-white mt-8">
          <div className={"border-b border-gray-200 mb-4"}>
            <Text variant="label" size="base">
              추가 정보
            </Text>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Text size="sm" className="font-medium">
                요구사항
              </Text>
              <TextArea
                className={"h-40"}
                value={formData.requirements}
                onChange={(e) =>
                  handleInputChange("requirements", e.target.value)
                }
                placeholder="매니저기가 숙지할 요청을 입력해 주세요.&#10;ex) 긴급상황시 OOO원원에 주치의.&#10;사료별로 맞춘 영양제로 부탁드립니다..."
                rows={10}
              />
            </div>

            <div className="space-y-2">
              <Text size="sm" className="font-medium">
                보관 물품
              </Text>
              <TextArea
                className={"h-40"}
                value={formData.storedItems}
                onChange={(e) =>
                  handleInputChange("storedItems", e.target.value)
                }
                placeholder="보관 물품을 입력해주세요."
                rows={10}
              />
            </div>
          </div>
        </div>

        {/* 취소하기 버튼 */}
        <div className="text-center pt-4">
          <Button
            variant="link"
            size={"xl"}
            className="text-red-500 font-bold hover:text-red-600"
            onClick={handleCancel}
          >
            취소하기
          </Button>
        </div>
      </div>
      {showCancelModal && (
        <CancelModal
          isOpen={showCancelModal}
          onClose={() => setShowCancelModal(false)}
          onCancel={() => {}}
        />
      )}
    </Modal>
  );
};

export default ScheduleDetailModal;
