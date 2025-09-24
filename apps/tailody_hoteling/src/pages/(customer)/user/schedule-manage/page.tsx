import { Badge, Card, DateInput, Text, Button } from "@repo/ui";
import { ChevronDown, ChevronUp, Info } from "lucide-react";
import * as React from "react";
import { useEffect, useState } from "react";
import { mockUsageHistory } from "@/pages/(customer)/user/mypage/mockData";
import { useNavigate } from "react-router";
import useHeader from "@/hook/useHeader.ts";
import { UsageHistory } from "@/pages/(customer)/user/mypage/type";
import { SCHEDULE_STATUS_ENUM } from "@/pages/(manager)/(user)/scheduleManage/types.ts";
import ScheduleStatusInfoDrawer from "@/pages/(customer)/user/schedule-manage/detail/ScheduleStatusInfoDrawer.tsx";
import ScheduleManageDetailModal from "@/pages/(customer)/user/schedule-manage/detail/page.tsx";
import { useBottomNavStore } from "@/stores/useBottomNavStore.ts";

export interface ScheduleManagePageProps {}

const ScheduleManagePage = ({}: ScheduleManagePageProps) => {
  const [selectedPeriod, setSelectedPeriod] = useState(
    "2024.09.30 ~ 2024.09.30",
  );

  const [selectOptions, setSelectOptions] = useState<SCHEDULE_STATUS_ENUM[]>([
    SCHEDULE_STATUS_ENUM.WAITING,
    SCHEDULE_STATUS_ENUM.CONFIRMED,
    SCHEDULE_STATUS_ENUM.CANCELED,
    SCHEDULE_STATUS_ENUM.ISUED,
    SCHEDULE_STATUS_ENUM.COMPLETED,
  ]);

  const usageItems = [
    { value: SCHEDULE_STATUS_ENUM.WAITING, label: "예약대기" },
    { value: SCHEDULE_STATUS_ENUM.CONFIRMED, label: "예약확정" },
    { value: SCHEDULE_STATUS_ENUM.CANCELED, label: "거절됨" },
    { value: SCHEDULE_STATUS_ENUM.ISUED, label: "취소됨" },
  ];

  const [isExpanded, setIsExpanded] = useState(false);
  const [isUsageDetailModalOpen, setIsUsageDetailModalOpen] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState<UsageHistory | null>(
    null,
  );

  // 상태 정보 Drawer 관련 state 추가
  const [isStatusInfoDrawerOpen, setIsStatusInfoDrawerOpen] = useState(false);

  useHeader({
    title: "예약관리",
    showBack: false,
    onBack: () => navigate(-1),
  });

  const { showBottomNavbar } = useBottomNavStore();

  const navigate = useNavigate();

  // 이용내역 아이템 클릭 핸들러
  const handleUsageHistoryItemClick = (history: UsageHistory) => {
    setSelectedHistory(history);
    setIsUsageDetailModalOpen(true);
  };

  // 전체 선택/해제 핸들러
  const handleSelectAll = () => {
    if (selectOptions.length === usageItems.length) {
      // 모든 항목이 선택된 상태면 전체 해제
      setSelectOptions([]);
    } else {
      // 일부만 선택된 상태면 전체 선택
      setSelectOptions(usageItems.map((item) => item.value));
    }
  };

  // 개별 상태 토글 핸들러
  const handleStatusToggle = (status: SCHEDULE_STATUS_ENUM) => {
    setSelectOptions((prev) => {
      if (prev.includes(status)) {
        // 이미 선택된 경우 배열에서 제거
        return prev.filter((item) => item !== status);
      } else {
        // 선택되지 않은 경우 배열에 포함
        return [...prev, status];
      }
    });
  };

  // Info 아이콘 클릭 핸들러 추가
  const handleInfoClick = () => {
    setIsStatusInfoDrawerOpen(true);
  };

  // 서비스 예약 핸들러
  const addScheduleHandler = () => {
    console.log("서비스 예약하기");
  };

  useEffect(() => {
    showBottomNavbar();
  }, [isUsageDetailModalOpen]);

  // 미이용 상태 화면
  const renderNoItemScreen = () => (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
      <div className="mb-8">
        <h2 className="text-xl font-medium text-gray-800 mb-2">
          예약 내역이 없습니다.
        </h2>
        <p className="text-gray-500 text-sm">먼저 예약을 진행해 주세요.</p>
      </div>
      <Button
        size={"sm"}
        className={"w-1/2"}
        onClick={addScheduleHandler}
        aria-label="호텔 예약하기"
      >
        서비스 예약하기
      </Button>
    </div>
  );

  return (
    <div className={"text-left"}>
      <div>
        <div className="flex items-center justify-between py-4 gap-2">
          <div className="flex items-center justify-between gap-2">
            {/* 개별 상태 필터 */}
            {usageItems.map((item) => (
              <Badge
                key={item.value}
                className={`cursor-pointer text-xs font-semibold px-2 py-1 transition-colors ${
                  selectOptions.includes(item.value)
                    ? "bg-primary text-white"
                    : "bg-neutral-100 text-neutral-300 hover:bg-neutral-200"
                }`}
                onClick={() => handleStatusToggle(item.value)}
                role="button"
                aria-label={`${item.label} 상태 ${selectOptions.includes(item.value) ? "해제" : "선택"}`}
                aria-pressed={selectOptions.includes(item.value)}
              >
                {item.label}
              </Badge>
            ))}
          </div>
          <div>
            <button
              onClick={handleInfoClick}
              className="p-1 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="예약상태 정보 보기"
            >
              <Info width={18} color={"gray"} />
            </button>
          </div>
        </div>

        {/* 검색 필터 */}
        <div className="mb-6">
          <div
            className="flex items-center justify-between rounded-lg cursor-pointer"
            onClick={() => setIsExpanded((prev) => !prev)}
            role="button"
            aria-expanded={isExpanded}
            aria-label="검색 필터 토글"
          >
            <Text bold>검색</Text>
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" aria-hidden="true" />
            ) : (
              <ChevronDown
                className="w-5 h-5 text-gray-400"
                aria-hidden="true"
              />
            )}
          </div>

          <div>
            <Text size={"xs"} className="text-neutral-400">
              {selectedPeriod}
            </Text>
          </div>
          {isExpanded && (
            <div className="grid grid-cols-2 gap-2 mt-3">
              <div>
                <Text size={"xs"} bold className="mb-4">
                  시작일
                </Text>
                <DateInput
                  placeholder="2024.09.30"
                  onSelectDate={() => {}}
                  className="text-sm"
                  aria-label="시작일 선택"
                />
              </div>
              <div>
                <Text size={"xs"} bold className="mb-4">
                  종료일
                </Text>
                <DateInput
                  placeholder="2024.09.30"
                  onSelectDate={() => {}}
                  className="text-sm"
                  aria-label="종료일 선택"
                />
              </div>
            </div>
          )}
        </div>

        {/* 이용내역 리스트 */}
        <div className="space-y-4">
          {mockUsageHistory.length > 0 ? (
            <>
              <Text className="text-sm text-gray-500">총 5건이 있습니다.</Text>

              {mockUsageHistory.map((history) => (
                <Card
                  key={history.id}
                  className="p-4 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => handleUsageHistoryItemClick(history)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleUsageHistoryItemClick(history);
                    }
                  }}
                  aria-label={`${history.petName} 이용내역 상세보기`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <Text bold>{history.petName}</Text>
                    <Badge
                      variant="default"
                      shape={"square"}
                      className="bg-success-50 text-success-400 text-xs"
                    >
                      이용완료
                    </Badge>
                  </div>

                  <div className="space-y-1 text-xs text-gray-500">
                    <div className="flex justify-between">
                      <Text size={"xs"} className="text-neutral-400 mb-2">
                        {history.serviceName}
                      </Text>
                    </div>
                    <div className="flex justify-between">
                      <Text size={"xs"} className="text-neutral-400 mb-2">
                        반려동물 이름
                      </Text>
                      <Text size={"xs"} className="text-neutral-400 mb-2">
                        {history.petName}
                      </Text>
                    </div>
                    <div className="flex justify-between">
                      <Text size={"xs"} className="text-neutral-400 mb-2">
                        입실시간
                      </Text>
                      <Text size={"xs"} className="text-neutral-400 mb-2">
                        {history.checkInTime}
                      </Text>
                    </div>
                    <div className="flex justify-between">
                      <Text size={"xs"} className="text-neutral-400 mb-2">
                        퇴실시간
                      </Text>
                      <Text size={"xs"} className="text-neutral-400 mb-2">
                        {history.checkOutTime}
                      </Text>
                    </div>
                  </div>
                </Card>
              ))}
            </>
          ) : (
            renderNoItemScreen()
          )}
        </div>
      </div>

      {/* 모달들 */}
      {isUsageDetailModalOpen && (
        <ScheduleManageDetailModal
          isOpen={isUsageDetailModalOpen}
          onClose={() => setIsUsageDetailModalOpen(false)}
          history={selectedHistory}
        />
      )}

      {/* 예약상태 정보 Drawer */}
      <ScheduleStatusInfoDrawer
        isOpen={isStatusInfoDrawerOpen}
        onClose={() => setIsStatusInfoDrawerOpen(false)}
      />
    </div>
  );
};

export default ScheduleManagePage;
