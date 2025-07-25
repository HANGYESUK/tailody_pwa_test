import { AlertData } from "@/pages/(customer)/user/alert/components/CustomerAlertItem.tsx";
import { Text } from "@repo/ui";
import EscalationAlertItem from "@/components/feature/alert/EscalationAlertItem.tsx";
import { ReactNode, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getDetections, METRIC_ENUM } from "@repo/api";

interface AlertListProps {
  nodeId: number;
  metricType: METRIC_ENUM;
  title: ReactNode;
}

// 알림 목록 컴포넌트
const AlertList = ({ nodeId, metricType, title }: AlertListProps) => {
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);

  const {
    data: detections,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["getDetections", metricType, nodeId],
    queryFn: () =>
      getDetections({
        queryParams: { nodeId: nodeId, metricType: metricType, page, size },
      }),
  });

  return (
    <div className="flex flex-col h-full overflow-auto">
      <div className="flex items-center justify-between mb-3 flex-shrink-0">
        {title}
      </div>

      <div className="flex-1 overflow-y-auto" style={{ maxHeight: "280px" }}>
        {detections?.data && detections?.data?.content?.length > 0 ? (
          <>
            {detections?.data?.content.map((detection) => (
              <EscalationAlertItem
                key={detection.id}
                detectionId={detection.id}
              />
            ))}
          </>
        ) : (
          <div className="text-center py-8">
            <Text className="text-sm text-gray-400">
              이상탐지 내역이 없습니다
            </Text>
          </div>
        )}
      </div>
    </div>
  );
};

export default AlertList;
