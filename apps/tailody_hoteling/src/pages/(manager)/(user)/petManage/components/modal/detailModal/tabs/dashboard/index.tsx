import {
  Activity,
  ADMISSIONSTEP_ENUM,
  Pet,
} from "@/pages/(manager)/(user)/petManage/type";
import React from "react";
import PetInfoSection from "@/pages/(manager)/(user)/petManage/components/modal/detailModal/tabs/dashboard/PetInfoSection.tsx";
import ScheduleSection from "@/pages/(manager)/(user)/petManage/components/modal/detailModal/tabs/dashboard/ScheduleSection.tsx";

interface DashboardTabProps {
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

const DashboardTab: React.FC<DashboardTabProps> = ({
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
}) => {
  return (
    <div className={"w-full flex justify-between"}>
      <div className="w-1/2 overflow-y-auto">
        <PetInfoSection pet={pet} />
      </div>
      {/* 우측 패널 - 탭 컨텐츠 */}
      <div className="w-1/2 h-full flex flex-col overflow-hidden">
        <ScheduleSection
          admissionStep={admissionStep}
          selectedEndDate={selectedEndDate}
          selectedHours={selectedHours}
          selectedMinutes={selectedMinutes}
          onDateChange={onDateChange}
          onHourSelection={onHourSelection}
          onMinutesChange={onMinutesChange}
          onConfirmAdmission={onConfirmAdmission}
          onCancelAdmission={onCancelAdmission}
          onQuickAdmission={onQuickAdmission}
          activities={activities}
        />
      </div>
    </div>
  );
};

export default DashboardTab;
