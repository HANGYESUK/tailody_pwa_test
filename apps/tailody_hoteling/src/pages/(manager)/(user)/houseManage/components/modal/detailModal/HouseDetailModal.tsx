import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import type { TabItem } from "@repo/ui";
import { CustomTabs, Modal } from "@repo/ui";
import DashboardTab from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/tabs/dashboard/DashboardTab.tsx";
import EnvChatTab from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/tabs/envChart/EnvChatTab.tsx";
import PetManageTab from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/tabs/petManage/PetManageTab.tsx";
import AlertManageTab from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/tabs/alertManage/AlertManageTab.tsx";
import UsageHistoryTab from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/tabs/usageHistory/UsageHistoryTab.tsx";
import ControlManageTab from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/tabs/controlManage/ControlManageTab.tsx";
import DetectionTab from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/tabs/detection/DetectionTab.tsx";

export interface HouseDetailModalProps {
  open: boolean;
  onClose: () => void;
  houseId: number;
  nodeId: number;
  defaultTab?: string;
}

export type HouseDetailTabValues =
  | "dashboard"
  | "envChart"
  | "pet-manage"
  | "alert-manage"
  | "usage-history";

const HouseDetailModal = ({
  open,
  onClose,
  nodeId,
  houseId,
  defaultTab,
}: HouseDetailModalProps) => {
  const navigate = useNavigate();
  const location = useLocation();

  // 역방향 매핑 (URL에서 탭으로)
  const urlToTabMapping: { [key: string]: string } = {
    dashboard: "dashboard",
    envChart: "envChart",
    petManage: "pet-manage",
    alertManage: "alert-manage",
    usageHistory: "usage-history",
    detection: "detection",
  };

  // 기본 탭 설정 (URL 파라미터 또는 dashboard)
  const getInitialTab = () => {
    if (defaultTab && urlToTabMapping[defaultTab]) {
      return urlToTabMapping[defaultTab];
    }
    return "dashboard";
  };

  const [activeTab, setActiveTab] = useState<string>(getInitialTab());

  // URL 파라미터가 변경될 때 탭 업데이트
  useEffect(() => {
    if (defaultTab && urlToTabMapping[defaultTab]) {
      setActiveTab(urlToTabMapping[defaultTab]);
    }
  }, [defaultTab]);

  // 탭 변경 시 URL 업데이트
  const handleTabChange = (tabValue: string) => {
    setActiveTab(tabValue);

    // 탭에 따른 URL 매핑
    const tabToUrlMapping: { [key: string]: string } = {
      dashboard: "dashboard",
      envChart: "envChart",
      "pet-manage": "petManage",
      "alert-manage": "alertManage",
      "usage-history": "usageHistory",
      "house-control": "houseControl",
      detection: "detection",
    };

    const urlSegment = tabToUrlMapping[tabValue] || "dashboard";
    const urlParams = new URLSearchParams(location.search);

    navigate(
      `/manager/house-manage/detail/${urlSegment}?${urlParams.toString()}`,
    );
  };

  const tabItems: TabItem[] = [
    {
      value: "dashboard",
      label: "대시보드",
      content: (
        <DashboardTab
          nodeId={nodeId}
          onChangeTab={(tab) => setActiveTab(tab)}
        />
      ),
    },
    {
      value: "envChart",
      label: "환경지표",
      content: <EnvChatTab nodeId={nodeId} />,
    },
    {
      value: "pet-manage",
      label: "반려동물 관리",
      content: <PetManageTab nodeId={nodeId} />,
    },
    {
      value: "alert-manage",
      label: "알림 설정",
      content: <AlertManageTab nodeId={nodeId} />,
    },
    {
      value: "house-control",
      label: "제어 설정",
      content: <ControlManageTab nodeId={nodeId} />,
    },
    {
      value: "usage-history",
      label: "이용내역",
      content: <UsageHistoryTab houseId={houseId} />,
    },
    {
      value: "detection",
      label: "이상치 감지",
      content: <DetectionTab nodeId={nodeId} />,
    },
  ];

  return (
    <Modal
      open={open}
      onOpenChange={onClose}
      title={`${nodeId} - 상세보기`}
      customSize={true}
      width="90vw"
      height="90vh"
      maxWidth="1200px"
      maxHeight="90vh"
      disableBackdropClick={true}
      contentClassName={"overflow-auto px-4"}
    >
      <div className="flex flex-col h-full min-h-0">
        {/* Tabs - Fixed Header */}
        <div className="px-4 pb-4 flex-shrink-0">
          <CustomTabs
            items={tabItems}
            activeTab={activeTab}
            onChange={handleTabChange}
            showContent={false}
            variant={"ghost"}
          />
        </div>

        {/* Content - Scrollable with fixed height */}
        <div className="flex-1 px-4 pb-4 min-h-0 overflow-hidden">
          <div className="h-full overflow-y-auto">
            {tabItems.find((item) => item.value === activeTab)?.content}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default HouseDetailModal;
