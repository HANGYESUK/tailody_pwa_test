// src/components/PetDetailModal.tsx
import React, { useCallback, useState } from "react";
import { CustomTabs, Modal } from "@repo/ui";
import {
  Activity,
  ADMISSIONSTEP_ENUM,
  Pet,
} from "@/pages/(manager)/(user)/petManage/type";
import DashboardTab from "@/pages/(manager)/(user)/petManage/components/modal/detailModal/tabs/dashboard";
import ScheduleTab from "src/pages/(manager)/(user)/petManage/components/modal/detailModal/tabs/scheduleManage";
import UsageHistoryTab from "@/pages/(manager)/(user)/petManage/components/modal/detailModal/tabs/usageHistory/UsageHistoryTab.tsx";

export interface PetDetailModalProps {
  open: boolean;
  onOpenChange: () => void;
  pet: Pet | null;
}

const mockActivities: Activity[] = [
  {
    id: "1",
    type: "timeline",
    startTime: "2025-09-15 10:34",
    endTime: "2025-09-20 10:34",
    duration: "3시간 20분",
    status: "walk",
    manager: "OOO",
    note: "공원에서 즐거운 시간을 보냈습니다.",
  },
  {
    id: "2",
    type: "count",
    startTime: "2025-10-12 오전 8시 10분",
    duration: "10.3분",
    status: "play",
    manager: "ㅁㅁㅁ",
    note: "다른 강아지와 재미있게 놀았습니다. - 건강 상태 매우 양호",
  },
  {
    id: "3",
    type: "count",
    startTime: "2025-10-12 오전 8시 10분",
    status: "training",
    manager: "OOO",
    note: "OO 훈련 컨설팅 - 특출함 30%향상",
  },
  {
    id: "4",
    type: "count",
    startTime: "2025-10-12 오전 8시 10분",
    status: "snack",
    manager: "ㅁㅁㅁ",
    note: "간식급여 - 오늘 할당량 채움",
  },
];

const calculateEndTime = (hours: number): string => {
  const now = new Date();
  const endTime = new Date(now.getTime() + hours * 60 * 60 * 1000);
  return endTime.toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// ========================================
// 메인 PetDetailModal 컴포넌트
// ========================================
const PetDetailModal: React.FC<PetDetailModalProps> = ({
  open,
  onOpenChange,
  pet,
}) => {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [admissionStep, setAdmissionStep] = useState<ADMISSIONSTEP_ENUM>(
    ADMISSIONSTEP_ENUM.INITIAL,
  );
  const [selectedEndDate, setSelectedEndDate] = useState<Date | undefined>();
  const [selectedHours, setSelectedHours] = useState<number>(0);
  const [selectedMinutes, setSelectedMinutes] = useState<string>("");

  // 이벤트 핸들러들
  const handleQuickAdmission = useCallback(() => {
    setAdmissionStep(ADMISSIONSTEP_ENUM.INPUT_FORM);
  }, []);

  const handleHourSelection = useCallback((hours: number) => {
    setSelectedHours(hours);
    const endTime = calculateEndTime(hours);
    console.log(`${hours}시간 선택됨. 종료 예정: ${endTime}`);
  }, []);

  const handleConfirmAdmission = useCallback(() => {
    console.log("입소 확정:", {
      endDate: selectedEndDate,
      hours: selectedHours,
      minutes: selectedMinutes,
    });
    setAdmissionStep(ADMISSIONSTEP_ENUM.ADMITTED);
  }, [selectedEndDate, selectedHours, selectedMinutes]);

  const handleCancelAdmission = useCallback(() => {
    setAdmissionStep(ADMISSIONSTEP_ENUM.INITIAL);
    setSelectedEndDate(undefined);
    setSelectedHours(0);
    setSelectedMinutes("");
  }, []);

  const handleDateChange = useCallback((date: Date | undefined) => {
    setSelectedEndDate(date);
  }, []);

  const handleMinutesChange = useCallback((minutes: string) => {
    setSelectedMinutes(minutes);
  }, []);

  // 탭 아이템들
  const tabItems = [
    { value: "dashboard", label: "대시보드" },
    {
      value: "schedule",
      label: "일정관리",
      disabled: admissionStep !== ADMISSIONSTEP_ENUM.ADMITTED,
    },
    { value: "usage", label: "이용내역" },
  ];

  if (!pet) return null;

  // 탭별 콘텐츠 렌더링
  const renderTabContent = (): JSX.Element => {
    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardTab
            pet={pet}
            admissionStep={admissionStep}
            selectedEndDate={selectedEndDate}
            selectedHours={selectedHours}
            selectedMinutes={selectedMinutes}
            onDateChange={handleDateChange}
            onHourSelection={handleHourSelection}
            onMinutesChange={handleMinutesChange}
            onConfirmAdmission={handleConfirmAdmission}
            onCancelAdmission={handleCancelAdmission}
            onQuickAdmission={handleQuickAdmission}
            activities={mockActivities}
          />
        );
      case "schedule":
        return (
          <ScheduleTab
            pet={pet}
            admissionStep={admissionStep}
            selectedEndDate={selectedEndDate}
            selectedHours={selectedHours}
            selectedMinutes={selectedMinutes}
            onDateChange={handleDateChange}
            onHourSelection={handleHourSelection}
            onMinutesChange={handleMinutesChange}
            onConfirmAdmission={handleConfirmAdmission}
            onCancelAdmission={handleCancelAdmission}
            onQuickAdmission={handleQuickAdmission}
            activities={mockActivities}
          />
        );
      case "usage":
        // TODO 추후 반려동물 기준 이용내역으로 변경(houseId 제거)
        return <UsageHistoryTab houseId={-1} />;
      default:
        return (
          <DashboardTab
            pet={pet}
            admissionStep={admissionStep}
            selectedEndDate={selectedEndDate}
            selectedHours={selectedHours}
            selectedMinutes={selectedMinutes}
            onDateChange={handleDateChange}
            onHourSelection={handleHourSelection}
            onMinutesChange={handleMinutesChange}
            onConfirmAdmission={handleConfirmAdmission}
            onCancelAdmission={handleCancelAdmission}
            onQuickAdmission={handleQuickAdmission}
            activities={mockActivities}
          />
        );
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="상세보기"
      customSize={true}
      maxWidth="90%"
      maxHeight="90%"
    >
      <div className="h-full flex flex-col">
        {/* 탭 헤더 - 고정 */}
        <div className="flex-shrink-0 mx-4">
          <CustomTabs
            items={tabItems}
            activeTab={activeTab}
            onChange={setActiveTab}
            size="xl"
          />
        </div>

        {/* 메인 컨텐츠 영역 */}
        <div className="flex-1 flex mx-6 overflow-hidden">
          {renderTabContent()}
        </div>
      </div>
    </Modal>
  );
};

export default PetDetailModal;
