import {
  ACTIVE_ENUM,
  Activity,
  ADMISSIONSTEP_ENUM,
  Pet,
} from "@/pages/(manager)/(user)/petManage/type";
import React, { ReactNode, useEffect, useState } from "react";
import {
  Badge,
  Button,
  Checkbox,
  Cookie,
  DogTraining,
  Input,
  Rest,
  Text,
  WalkDog,
} from "@repo/ui";
import convertStringToDate from "@/utils/convertStringToDate.ts";
import { calculateDuration } from "@/utils/calculateDuration.ts";
import Avatar from "@/components/common/Avatar.tsx";
import { activeDisplay } from "@/pages/(manager)/(user)/petManage/utils/activeDisplay.ts";
import { statusDisplay } from "@/pages/(manager)/(user)/petManage/utils/ststusDisplay.ts";
import ActivityList from "src/pages/(manager)/(user)/petManage/components/modal/detailModal/components/activity";
import PetActivityManager from "@/pages/(manager)/(user)/petManage/components/modal/detailModal/tabs/scheduleManage/ActivitySection.tsx";
import ScheduleIconCard from "@/pages/(manager)/(user)/petManage/components/modal/detailModal/components/schedule/ScheduleIconCard.tsx";

// InfoLayout 컴포넌트들
interface InfoLayoutProps {
  label: ReactNode;
  value: ReactNode;
}

const BasicInfo: React.FC<InfoLayoutProps> = ({ label, value }) => {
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

interface OptionInfoProps {
  label: ReactNode;
  value: string;
}

const OptionInfo = ({ label, value }: OptionInfoProps) => {
  const [inputShow, setInputShow] = useState(false);
  const [inputValue, setInputValue] = useState<string>();

  useEffect(() => {
    if (value) {
      setInputValue(value);
    }
  }, [value]);

  return (
    <div className={"w-full"}>
      <div className={"flex flex-col items-start  gap-1"}>
        <div className=" text-neutral-400">{label}</div>
        <div className={"flex items-center justify-between gap-2"}>
          {inputShow ? (
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.currentTarget.value)}
            />
          ) : (
            <div className="bg-neutral-50 py-1 px-2 ml-2 text-sm text-neutral-500 rounded">
              {value}
            </div>
          )}
          <Button
            variant="secondary"
            size="xs"
            className="w-1/6 text-black text-xs font-medium"
            onClick={() => setInputShow(!inputShow)}
          >
            {inputShow ? "취소" : "수정"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export interface ScheduleTabProps {
  pet: Pet;
  admissionStep: ADMISSIONSTEP_ENUM;
  onQuickAdmission: () => void;
  selectedEndDate: Date | undefined;
  selectedHours: number;
  selectedMinutes: string;
  onDateChange: (date: Date | undefined) => void;
  onHourSelection: (hours: number) => void;
  onMinutesChange: (minutes: string) => void;
  onConfirmAdmission: () => void;
  onCancelAdmission: () => void;
  activities?: Activity[];
}

const ScheduleTab = ({
  pet,
  admissionStep,
  selectedEndDate,
  selectedHours,
  selectedMinutes,
  onDateChange,
  onHourSelection,
  onMinutesChange,
  onConfirmAdmission,
  onCancelAdmission,
  onQuickAdmission,
  activities,
}: ScheduleTabProps) => {
  const [toGoHomeChecked, setToGoHomeChecked] = useState<boolean>(false);

  return (
    <div className={"w-full flex justify-between"}>
      <div className="w-1/2 overflow-y-auto">
        <div className="bg-white rounded-lg p-6">
          <div className={"mb-2"}>
            <Text size={"2xl"} bold>
              일정정보
            </Text>
          </div>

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
                    <Text
                      size="sm"
                      className="text-blue-600 text-xs font-semibold"
                    >
                      {statusDisplay(pet.status)}
                    </Text>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div className={"flex items-center justify-between gap-4 py-2"}>
            <OptionInfo label={"요구사항"} value={"기생충약 챙겨주세요"} />
            <OptionInfo
              label={"보관물품"}
              value={"장남감 3개, 유치원 가방 1개"}
            />
          </div>
          <div className="px-2 text-left">
            <div className="flex justify-start items-center gap-1">
              <div className="flex-col flex-1 justify-start items-center">
                <div>
                  <Text size="sm" className="font-semibold text-neutral-400">
                    등원일시
                  </Text>
                </div>
                <div>
                  <Text size="lg" bold className={"text-neutral-400"}>
                    {convertStringToDate(new Date().toString() || "")}
                  </Text>
                </div>
              </div>
              <div className="flex-col flex-1 justify-start items-center">
                <div>
                  <Text size="sm" className="font-semibold text-gray-600">
                    하원 예정일시
                  </Text>
                </div>
                <div>
                  <Text size="lg" bold className={"text-neutral-400"}>
                    {convertStringToDate(new Date().toString() || "")}
                  </Text>
                </div>
              </div>
              <div className="flex-col justify-start  rounded-lg p-1">
                <div>
                  <Text size="xs" bold className="text-primary mb-1">
                    총 이용 시간
                  </Text>
                </div>
                <div>
                  <Text size="2xl" bold className="text-primary">
                    {calculateDuration(new Date().toString() || "")}
                  </Text>
                </div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className={"flex"}>
              <Checkbox
                checked={toGoHomeChecked}
                onCheckedChange={(checked) => {
                  if (typeof checked === "boolean") {
                    setToGoHomeChecked(checked);
                  }
                }}
                label="하원 전 확인 완료"
              />
            </div>
            <div className={"flex flex-0 gap-2"}>
              <Button
                variant="destructive"
                size="sm"
                className="w-1/6"
                onClick={() => onCancelAdmission()}
                disabled={!toGoHomeChecked}
              >
                즉시하원
              </Button>
            </div>
          </div>
          <PetActivityManager />
        </div>
      </div>
      {/* 우측 패널 - 탭 컨텐츠 */}
      <div className="w-1/2 h-full flex flex-col overflow-hidden">
        {/* 탭 컨텐츠 */}
        <div className="flex-1 overflow-y-auto px-6">
          <div className="h-full pb-4 flex flex-col gap-2">
            {/* 일정 현황 */}
            <div
              className={`flex flex-col flex-1 rounded-lg ${admissionStep !== ADMISSIONSTEP_ENUM.ADMITTED && "border border-neutral-100 p-6"}`}
            >
              <div className="flex justify-between items-center mb-4">
                <div>
                  <Text variant="label">일정 현황</Text>
                </div>
              </div>

              {admissionStep === ADMISSIONSTEP_ENUM.ADMITTED ? (
                <div className="space-y-4">
                  {/* 통계 카드들 */}
                  <div className="grid grid-cols-2 gap-4">
                    <ScheduleIconCard
                      label={"총 산책시간"}
                      value={" 1.3 시간"}
                      icon={<WalkDog width={48} height={48} />}
                    />

                    <ScheduleIconCard
                      label={"총 휴식시간"}
                      value={"4.2 시간"}
                      icon={<Rest width={48} height={48} />}
                    />

                    <ScheduleIconCard
                      label={"총 간식급여 횟수"}
                      value={"3 회"}
                      icon={<Cookie width={48} height={48} />}
                    />

                    <ScheduleIconCard
                      label={"총 훈련 횟수"}
                      value={"2 회"}
                      icon={<DogTraining width={48} height={48} />}
                    />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 text-center py-16">
                  <div>
                    <Text
                      size={"xl"}
                      className="font-semibold mb-2 text-neutral-500"
                    >
                      확인된 일정이 없습니다.
                    </Text>
                  </div>
                  <div>
                    <Text className="text-sm text-neutral-400 mb-4">
                      먼저 입소를 진행해 주세요.
                    </Text>
                  </div>
                  <Button
                    className={"w-1/5"}
                    variant="default"
                    size="sm"
                    onClick={onQuickAdmission}
                  >
                    즉시 입소
                  </Button>
                </div>
              )}
            </div>

            {/* 활동내역 */}
            <div
              className={`flex flex-col flex-1 rounded-lg mt-6 ${admissionStep !== ADMISSIONSTEP_ENUM.ADMITTED && "border border-neutral-100 p-6"}`}
            >
              <Text variant="label">활동내역</Text>
              {admissionStep === ADMISSIONSTEP_ENUM.ADMITTED && !!activities ? (
                <div className="text-center py-4 overflow-hidden">
                  <ActivityList activities={activities} />
                </div>
              ) : (
                <div className="text-center py-16">
                  <div>
                    <Text className="text-lg font-medium mb-2">
                      조회 된 내역이 없습니다.
                    </Text>
                  </div>
                  <div>
                    <Text className="text-sm text-neutral-500">
                      일시 입소를 진행해 주세요.
                    </Text>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleTab;
