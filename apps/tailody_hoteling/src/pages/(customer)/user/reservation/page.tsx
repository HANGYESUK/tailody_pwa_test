import React, { useEffect, useState } from "react";
import { Button, Text, Progress } from "@repo/ui";
import { ChevronLeft } from "lucide-react";

// Data and Types
import { ReservationData, House, Pet } from "./@types";
import { mockPets, mockBranches, mockHouses, timeOptions } from "./mockData";

// Components
import StepIntro from "@/pages/(customer)/user/reservation/components/StepIntro.tsx";
import StepBranchSelection from "@/pages/(customer)/user/reservation/components/StepBranchSelection.tsx";
import StepHouseSelection from "@/pages/(customer)/user/reservation/components/StepHouseSelection.tsx";
import StepReservationInfo from "@/pages/(customer)/user/reservation/components/StepReservationInfo.tsx";
import HouseInfoDrawer from "@/pages/(customer)/user/reservation/components/HouseInfoDrawer.tsx";
import StepPetSelection from "@/pages/(customer)/user/reservation/components/StepPetSelection.tsx";
import { useNavigate } from "react-router";
import { useBottomNavStore } from "@/stores/useBottomNavStore.ts";
import useHeader from "@/hook/useHeader.ts";

const PetReservationPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isHouseDetailOpen, setIsHouseDetailOpen] = useState(false);
  const [selectedHouseDetail, setSelectedHouseDetail] = useState<House | null>(
    null,
  );

  const progress = (currentStep / 4) * 100;

  const [reservationData, setReservationData] = useState<ReservationData>({
    selectedPet: null,
    selectedBranch: "",
    selectedHouse: "",
    isDayOnly: false,
    startDate: null,
    endDate: null,
    startTime: "09:00",
    endTime: "13:00",
    requirements:
      "매니저가 숙지해야 하는 정보를 입력해 주세요.\nex) 간식상황시 OOO병원으로 가주세요,\n산책할떄 목줄에 신경 쓰여 이허스로 보틀드림 합니다...",
    additionalNotes: "",
  });

  const navigate = useNavigate();

  const { hideBottomNavbar } = useBottomNavStore();

  useHeader({
    title: "예약하기",
    showBack: true,
    onBack: () => navigate(-1),
  });

  const steps = [
    "예약하기",
    "반려동물 선택",
    "지점 선택",
    "하우스 선택",
    "이용정보 입력",
  ];

  // Event Handlers
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handlePetSelect = (pet: Pet) => {
    setReservationData((prev) => ({
      ...prev,
      selectedPet: pet,
    }));
  };

  const handleBranchSelect = (branchId: string) => {
    setReservationData((prev) => ({
      ...prev,
      selectedBranch: branchId,
    }));
  };

  const handleHouseSelect = (houseId: string) => {
    setReservationData((prev) => ({
      ...prev,
      selectedHouse: houseId,
    }));
  };

  const handleHouseDetailOpen = (house: House) => {
    setSelectedHouseDetail(house);
    setIsHouseDetailOpen(true);
  };

  const handleReservationDataChange = (data: Partial<ReservationData>) => {
    setReservationData((prev) => ({ ...prev, ...data }));
  };

  // Button state management
  const getButtonText = () => {
    if (currentStep === 0) return "예약하기";
    if (currentStep === 4) return "예약 하기";
    return "선택 완료";
  };

  const isButtonDisabled = () => {
    switch (currentStep) {
      case 1:
        return !reservationData.selectedPet;
      case 2:
        return !reservationData.selectedBranch;
      case 3:
        return !reservationData.selectedHouse;
      default:
        return false;
    }
  };

  const handleButtonClick = () => {
    if (currentStep === 4) {
      alert("예약이 완료되었습니다!");
    } else {
      handleNext();
    }
  };

  // Render step component
  const renderStepComponent = () => {
    switch (currentStep) {
      case 0:
        return <StepIntro />;
      case 1:
        return (
          <StepPetSelection
            pets={mockPets}
            selectedPet={reservationData.selectedPet}
            onPetSelect={handlePetSelect}
          />
        );
      case 2:
        return (
          <StepBranchSelection
            branches={mockBranches}
            selectedBranch={reservationData.selectedBranch}
            onBranchSelect={handleBranchSelect}
          />
        );
      case 3:
        return (
          <StepHouseSelection
            houses={mockHouses}
            selectedHouse={reservationData.selectedHouse}
            onHouseSelect={handleHouseSelect}
            onHouseDetailOpen={handleHouseDetailOpen}
          />
        );
      case 4:
        return (
          <StepReservationInfo
            pets={mockPets}
            reservationData={reservationData}
            onReservationDataChange={handleReservationDataChange}
            timeOptions={timeOptions}
          />
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    hideBottomNavbar();
  }, [navigate, hideBottomNavbar]);

  return (
    <div className="min-h-screen">
      {currentStep > 0 && (
        <div className="py-2">
          <div className="flex justify-between items-center mb-2">
            <Text size="sm" className="text-gray-500">
              {currentStep} / 4 단계
            </Text>
            <Text size="sm" className="text-gray-500">
              {steps[currentStep]}
            </Text>
          </div>
          <Progress value={progress} className="w-full" />
        </div>
      )}

      {/* Main Content */}
      <div className="pb-20">{renderStepComponent()}</div>

      {/* Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 max-w-md mx-auto">
        <Button
          size={"lg"}
          onClick={handleButtonClick}
          disabled={isButtonDisabled()}
        >
          {getButtonText()}
        </Button>
      </div>

      {/* House Detail Drawer */}
      <HouseInfoDrawer
        isOpen={isHouseDetailOpen}
        onClose={() => setIsHouseDetailOpen(false)}
        house={selectedHouseDetail}
      />
    </div>
  );
};

export default PetReservationPage;
