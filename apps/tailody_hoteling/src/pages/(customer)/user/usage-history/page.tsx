import { Badge, Card, DateInput, Text } from "@repo/ui";
import { ChevronDown, ChevronRight, ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";
import { mockUsageHistory } from "@/pages/(customer)/user/mypage/mockData";
import { useNavigate } from "react-router";
import useHeader from "@/hook/useHeader.ts";
import { useBottomNavStore } from "@/stores/useBottomNavStore.ts";
import * as React from "react";
import UserInfoForm from "@/pages/(customer)/user/mypage/components/UsageInfoForm.tsx";
import UsageHistoryDetailModal from "@/pages/(customer)/user/usage-history/detail/page.tsx";
import { UsageHistory } from "@/pages/(customer)/user/mypage/type";

export interface UsageHistoryPageProps {}

const UsageHistoryPage = ({}: UsageHistoryPageProps) => {
  const [selectedPeriod, setSelectedPeriod] = useState(
    "2024.09.30 ~ 2024.09.30",
  );

  const [isExpanded, setIsExpanded] = useState(false);

  const [isUsageDetailModalOpen, setIsUsageDetailModalOpen] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState<UsageHistory | null>(
    null,
  );

  const { hideBottomNavbar } = useBottomNavStore();

  useHeader({
    title: "이용내역",
    showBack: true,
    onBack: () => navigate(-1),
  });

  const navigate = useNavigate();

  // 이용내역 아이템 클릭 핸들러
  const handleUsageHistoryItemClick = (history: UsageHistory) => {
    setSelectedHistory(history);
    setIsUsageDetailModalOpen(true);
  };

  useEffect(() => {
    hideBottomNavbar();
  }, [navigate]);

  return (
    <div className={"text-left"}>
      <div>
        {/* 검색 필터 */}
        <div className="mb-6">
          <div
            className="flex items-center justify-between rounded-lg"
            onClick={() => setIsExpanded((prev) => !prev)}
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
                  navigate(`./${history.id}`);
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
        </div>
      </div>

      {/* 모달들 */}
      {isUsageDetailModalOpen && (
        <UsageHistoryDetailModal
          isOpen={isUsageDetailModalOpen}
          onClose={() => setIsUsageDetailModalOpen(false)}
          history={selectedHistory}
        />
      )}
    </div>
  );
};

export default UsageHistoryPage;
