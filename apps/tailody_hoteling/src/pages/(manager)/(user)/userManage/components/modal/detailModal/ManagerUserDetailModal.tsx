import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Card, CustomTabs, Modal, TabItem } from "@repo/ui";
import { useQuery } from "@tanstack/react-query";
import { getGroupMemberDetail } from "@repo/api";
import ManagerDetailUserManageTab from "@/pages/(manager)/(user)/userManage/components/modal/detailModal/tabs/ManagerDetailUserManageTab.tsx";
import ManagerDetailPetManageTab from "@/pages/(manager)/(user)/userManage/components/modal/detailModal/tabs/ManagerDetailPetManageTab.tsx";
import ManagerDetailUsageHistoryTab from "@/pages/(manager)/(user)/userManage/components/modal/detailModal/tabs/ManagerDetailUsageHistoryTab.tsx";
import { useMyGroups } from "@/hook/useMyGroups.ts";

const SKELETON_ARR = [0, 1, 2, 3, 4];

export interface UserDetailModalProps {
  open: boolean;
  onClose: () => void;
  userId: string;
  defaultTab?: string;
}
const ManagerUserDetailModal = ({
  open,
  onClose,
  userId,
  defaultTab,
}: UserDetailModalProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { selectedGroup } = useMyGroups();

  // API 호출
  const { data: userDetail, isLoading: isGroupMemberDetailLoading } = useQuery({
    queryKey: ["getGroupMemberDetail", userId],
    queryFn: () =>
      getGroupMemberDetail({
        pathParams: {
          groupId: selectedGroup?.id || -1,
          memberId: userId,
        },
      }),
    enabled: !!userId || !!selectedGroup?.id,
  });

  // 역방향 매핑 (URL에서 탭으로)
  const urlToTabMapping: { [key: string]: string } = {
    userManage: "user-manage",
    petManage: "pet-manage",
    storageManage: "storage-manage",
    usageHistory: "usage-history",
  };

  // 기본 탭 설정 (URL 파라미터 또는 dashboard)
  const getInitialTab = () => {
    if (defaultTab && urlToTabMapping[defaultTab]) {
      return urlToTabMapping[defaultTab];
    }
    return "user-manage";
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
      "user-manage": "userManage",
      "pet-manage": "petManage",
      "alert-manage": "alertManage",
      "usage-history": "usageHistory",
    };

    const urlSegment = tabToUrlMapping[tabValue] || "user-manage";
    const urlParams = new URLSearchParams(location.search);

    navigate(
      `/manager/user-manage/detail/${urlSegment}?${urlParams.toString()}`,
    );
  };

  const tabItems: TabItem[] = [
    {
      value: "user-manage",
      label: "사용자 관리",
      content: (
        <ManagerDetailUserManageTab userId={userId} onUpdateSuccess={onClose} />
      ),
    },
    {
      value: "pet-manage",
      label: "반려동물 관리",
      content: <ManagerDetailPetManageTab userId={userId} />,
    },
    // {
    //   value: "storage-manage",
    //   label: "보관물품 관리",
    //   content: <AlertManageTab nodeId={userId} />,
    // },
    {
      value: "usage-history",
      label: "이용내역",
      content: <ManagerDetailUsageHistoryTab userId={userId} />,
    },
  ];

  return (
    <Modal
      open={open}
      onOpenChange={onClose}
      title={`${userDetail?.data?.name} - 상세보기`}
      customSize={true}
      width="90vw"
      height="90vh"
      maxWidth="1200px"
      maxHeight="90vh"
      disableBackdropClick={true}
      contentClassName={"overflow-auto px-4"}
    >
      {isGroupMemberDetailLoading ? (
        SKELETON_ARR.map((item) => (
          <Card key={item} className={"w-full"} isLoading={true} />
        ))
      ) : (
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
      )}
    </Modal>
  );
};

export default ManagerUserDetailModal;
