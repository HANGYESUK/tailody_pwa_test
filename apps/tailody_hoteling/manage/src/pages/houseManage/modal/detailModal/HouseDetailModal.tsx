import React, { useState } from "react";
import type { TabItem } from "@repo/ui";
import { CustomTabs, Modal } from "@repo/ui";
import DashboardTab from "@/pages/houseManage/modal/detailModal/tabs/dashboard/DashboardTab.tsx";
import EnvChatTab from "@/pages/houseManage/modal/detailModal/tabs/envChart/EnvChatTab.tsx";
import PetManageTab from "@/pages/houseManage/modal/detailModal/tabs/petManage/PetManageTab.tsx";
import AlertManageTab from "@/pages/houseManage/modal/detailModal/tabs/alertManage/AlertManageTab.tsx";
import ControlManageTab from "@/pages/houseManage/modal/detailModal/tabs/controlManage/ControlManageTab.tsx";
import UsageHistoryTab from "@/pages/houseManage/modal/detailModal/tabs/usageHistory/UsageHistoryTab.tsx";

export interface HouseDetailModalProps {
  open: boolean;
  onClose: () => void;
  houseId: string;
}

const HouseDetailModal = ({
  open,
  onClose,
  houseId,
}: HouseDetailModalProps) => {
  const [activeTab, setActiveTab] = useState<string>("dashboard");

  const tabItems: TabItem[] = [
    { value: "dashboard", label: "대시보드", content: <DashboardTab /> },
    { value: "envChart", label: "환경지표", content: <EnvChatTab /> },
    { value: "pet-manage", label: "반려동물 관리", content: <PetManageTab /> },
    { value: "alert-manage", label: "알림 설정", content: <AlertManageTab /> },
    {
      value: "house-manage",
      label: "하우스 제어",
      content: <ControlManageTab />,
    },
    { value: "usage-history", label: "이용내역", content: <UsageHistoryTab /> },
  ];

  return (
    <Modal
      open={open}
      onOpenChange={onClose}
      title={`${houseId} - 상세보기`}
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
            onChange={setActiveTab}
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
