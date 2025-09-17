import {
  Activity,
  ADMISSIONSTEP_ENUM,
} from "@/pages/(manager)/(user)/petManage/type";
import {
  Button,
  Checkbox,
  Cookie,
  CustomTabs,
  DateInput,
  DogTraining,
  Input,
  Rest,
  Text,
  WalkDog,
} from "@repo/ui";
import ScheduleIconCard from "@/pages/(manager)/(user)/petManage/components/modal/detailModal/components/schedule/ScheduleIconCard.tsx";
import convertStringToDate from "@/utils/convertStringToDate.ts";
import { calculateDuration } from "@/utils/calculateDuration.ts";
import ActivityList from "@/pages/(manager)/(user)/petManage/components/modal/detailModal/components/activity";
import React, { useEffect, useState } from "react";

interface AdmissionFormProps {
  onConfirm?: () => void;
  onCancel?: () => void;
}

const AdmissionForm = ({ onConfirm, onCancel }: AdmissionFormProps) => {
  const [selectedHours, setSelectedHours] = useState<number>(1);
  const [selectedEndDate, setSelectedEndDate] = useState<Date>(new Date());
  const [selectedMinutes, setSelectedMinutes] = useState<string>("");

  // 현재 시간을 기준으로 종료일시 계산
  const calculateEndDate = (hours: number) => {
    const now = new Date();
    const endDate = new Date(now);

    if (hours >= 24) {
      // 일 단위 계산 (24시간 = 1일, 72시간 = 3일)
      const days = hours / 24;
      endDate.setDate(endDate.getDate() + days);
    } else {
      // 시간 단위 계산
      endDate.setHours(endDate.getHours() + hours);
    }

    return endDate;
  };

  // 이용시간 선택 핸들러
  const onHourSelection = (hours: number) => {
    setSelectedHours(hours);
    const newEndDate = calculateEndDate(hours);
    setSelectedEndDate(newEndDate);

    // 분 값도 현재 시간의 분으로 설정
    setSelectedMinutes(newEndDate.getMinutes().toString());
  };

  // 종료일 직접 변경 핸들러
  const onDateChange = (date: Date | undefined) => {
    setSelectedEndDate(date || new Date());
  };

  // 분 변경 핸들러
  const onMinutesChange = (minutes: string) => {
    setSelectedMinutes(minutes);
    // 분 값이 변경되면 종료일의 분도 업데이트
    if (minutes && !isNaN(parseInt(minutes))) {
      const newEndDate = new Date(selectedEndDate);
      newEndDate.setMinutes(parseInt(minutes));
      setSelectedEndDate(newEndDate);
    }
  };

  // 시간 변경 핸들러 (새로 추가)
  const onHourInputChange = (hours: string) => {
    if (hours && !isNaN(parseInt(hours))) {
      const newEndDate = new Date(selectedEndDate);
      newEndDate.setHours(parseInt(hours));
      setSelectedEndDate(newEndDate);
    }
  };

  // 컴포넌트 마운트 시 초기 종료일 설정
  useEffect(() => {
    const initialEndDate = calculateEndDate(selectedHours);
    setSelectedEndDate(initialEndDate);
    setSelectedMinutes(initialEndDate.getMinutes().toString());
  }, []);

  const onConfirmAdmission = () => {
    console.log("등원 확인:", {
      selectedHours,
      selectedEndDate,
    });
  };

  const onCancelAdmission = () => {
    console.log("등원 취소");
  };

  return (
    <div className={"flex flex-col gap-2"}>
      <div className="mb-2">
        <Text
          size={"xs"}
        >{`현재를 기준으로 등원을 진행합니다.\n이용시간 및 종료일을 입력해 주세요.`}</Text>
      </div>

      {/* 현재 시간 표시 */}
      <div className="mb-4 p-3 bg-blue-50 rounded-lg">
        <Text size="sm" className="text-blue-700">
          현재 시간: {new Date().toLocaleString("ko-KR")}
        </Text>
      </div>

      {/* 이용시간 선택 */}
      <div className="mb-6">
        <div className="mb-2">
          <Text bold>이용시간</Text>
        </div>
        <div className="flex gap-2">
          <CustomTabs
            items={[
              { value: "1", label: "1시간" },
              { value: "3", label: "3시간" },
              { value: "5", label: "5시간" },
              { value: "24", label: "1일" },
              { value: "72", label: "3일" },
            ]}
            activeTab={selectedHours.toString()}
            onChange={(value) => onHourSelection(parseInt(value))}
            variant="pills"
            size="sm"
            showContent={false}
          />
        </div>
      </div>

      {/* 종료 예정일 */}
      <div className="mb-6">
        <div className="mb-2">
          <Text bold>종료 예정일</Text>
        </div>
        <DateInput
          placeholder="날짜를 선택해 주세요"
          onSelectDate={onDateChange}
          initialValue={selectedEndDate}
          value={selectedEndDate.toString()}
        />
      </div>

      {/* 시간 및 분 입력 */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <div className="mb-2">
            <Text bold>시간</Text>
          </div>
          <Input
            placeholder="15"
            value={selectedEndDate.getHours().toString()}
            onChange={(e) => onHourInputChange(e.target.value)}
            aria-label="시간 입력"
          />
        </div>
        <div>
          <div className="mb-2">
            <Text bold>분</Text>
          </div>
          <Input
            placeholder="32"
            value={selectedMinutes}
            onChange={(e) => onMinutesChange(e.target.value)}
            aria-label="분 입력"
          />
        </div>
      </div>

      {/* 버튼 */}
      <div className="flex gap-2 justify-center">
        <div className={"flex gap-2 w-1/4"}>
          <Button variant="default" className="flex-1" onClick={onConfirm}>
            등원
          </Button>
          <Button variant="secondary" className="flex-1" onClick={onCancel}>
            닫기
          </Button>
        </div>
      </div>
    </div>
  );
};

interface ScheduleSectionProps {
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

const ScheduleSection = ({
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
}: ScheduleSectionProps) => {
  const [toGoHomeChecked, setToGoHomeChecked] = useState<boolean>(false);

  return (
    <div>
      {/* 탭 컨텐츠 */}
      <div className="flex-1 overflow-y-auto px-6">
        <div className="h-full pb-4 flex flex-col gap-2">
          {/* 일정 현황 */}
          <div
            className={`flex flex-col flex-1 rounded-lg ${admissionStep !== ADMISSIONSTEP_ENUM.ADMITTED && "border border-neutral-100 p-6"}`}
          >
            <div className="flex justify-between items-center mb-4">
              <div>
                <Text size={"2xl"} bold>
                  일정 현황
                </Text>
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
                <div className="my-4 px-2 text-left">
                  <div className="flex justify-start items-center gap-1">
                    <div className="flex-col flex-1 justify-start items-center">
                      <div>
                        <Text
                          size="sm"
                          className="font-semibold text-neutral-400"
                        >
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
                <div className="flex items-center gap-2">
                  <div className={"flex flex-1"}>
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
                      className="ml-auto"
                      onClick={() => onCancelAdmission()}
                      disabled={!toGoHomeChecked}
                    >
                      즉시하원
                    </Button>
                    <Button variant="secondary" size="sm">
                      상세보기
                    </Button>
                  </div>
                </div>
              </div>
            ) : admissionStep === ADMISSIONSTEP_ENUM.INPUT_FORM ? (
              <div className={"flex flex-col gap-2"}>
                <AdmissionForm
                  onConfirm={onConfirmAdmission}
                  onCancel={onCancelAdmission}
                />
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
                    먼저 등원을 진행해 주세요.
                  </Text>
                </div>
                <Button
                  className={"w-1/5"}
                  variant="default"
                  size="sm"
                  onClick={onQuickAdmission}
                >
                  즉시 등원
                </Button>
              </div>
            )}
          </div>

          {/* 활동내역 */}
          <div
            className={`flex flex-col flex-1 rounded-lg mt-6 ${admissionStep !== ADMISSIONSTEP_ENUM.ADMITTED && "border border-neutral-100 p-6"}`}
          >
            <Text size={"2xl"} bold>
              활동내역
            </Text>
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
  );
};

export default ScheduleSection;
