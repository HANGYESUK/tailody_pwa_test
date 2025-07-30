import * as React from "react";
import EnvSection from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/tabs/dashboard/EnvSection.tsx";
import AlertSection from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/tabs/dashboard/AlertSection.tsx";
import { useQuery } from "@tanstack/react-query";
import { getNodeDetailByGroupId, PetInfo } from "@repo/api";
import { useAllGroups } from "@/hook/useAllGroups.ts";
import PetSection from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/tabs/dashboard/PetSection.tsx";
import StreamingSection from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/tabs/dashboard/StreamingSection.tsx";
import { HouseDetailTabValues } from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/HouseDetailModal.tsx";

interface DashboardTabProps {
  nodeId: number;
  onChangeTab: (tab: HouseDetailTabValues) => void;
}

const DashboardTab = ({ nodeId, onChangeTab }: DashboardTabProps) => {
  const { selectedGroup } = useAllGroups();

  const { data: nodeDetail, isLoading: isNodeDetailLoading } = useQuery({
    queryKey: ["getNodeDetailByGroupId", nodeId, selectedGroup],
    queryFn: () =>
      getNodeDetailByGroupId({
        pathParams: { nodeId },
        queryParams: { groupId: selectedGroup?.id || -1 },
      }),
    enabled: selectedGroup?.id !== undefined,
  });

  return (
    <div className="grid grid-cols-2 gap-4 h-full min-h-0">
      {/* 상단 좌측: 실시간 영상 */}
      <StreamingSection
        isLoading={isNodeDetailLoading}
        streamUrl={nodeDetail?.data?.streamingUrl}
        onClickBottomBtn={() => onChangeTab("pet-manage")}
      />

      {/* 상단 우측: 현재 입실 반려동물 */}
      <PetSection
        isUsaged={!!nodeDetail?.data?.usageInfo}
        usageIds={
          nodeDetail?.data?.usageInfo ? [nodeDetail?.data?.usageInfo.id] : []
        }
        checkInTime={
          nodeDetail?.data?.usageInfo?.checkInTime
            ? nodeDetail?.data?.usageInfo.checkInTime
            : undefined
        }
        isLoading={isNodeDetailLoading}
        onClickRightBtn={() => onChangeTab("pet-manage")}
        groupId={selectedGroup?.id || -1}
        {...(nodeDetail?.data?.usageInfo?.pet as PetInfo)}
      />

      {/* 하단 좌측: 환경 지표 */}
      <EnvSection
        nodeId={nodeId}
        onClickBottomBtn={() => onChangeTab("envChart")}
      />

      {/* 하단 우측: 최근 알림 */}
      <AlertSection nodeId={nodeId} />
    </div>
  );
};

export default DashboardTab;
