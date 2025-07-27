import { Badge, Text } from "@repo/ui";
import { useQuery } from "@tanstack/react-query";
import {
  DETECTION_STATUS_ENUM,
  getDetectionDetail,
  getDetections,
} from "@repo/api";
import { useState } from "react";
import displayDateTime from "@/utils/displayDateTime.ts";

interface EscalationAlertItemProps {
  detectionId: string;
  onClick?: () => void;
}

const EscalationAlertItem = ({
  detectionId,
  onClick,
}: EscalationAlertItemProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const {
    data: detectionDetail,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["getDetections", detectionId],
    queryFn: () =>
      getDetectionDetail({
        pathParams: { detectionId: detectionId },
      }),
    enabled: !!detectionId,
  });

  console.error("detectionDetail", detectionDetail);

  const onToggle = () => {
    setIsExpanded(!isExpanded);
  };

  const getStatusColor = (status: DETECTION_STATUS_ENUM) => {
    switch (status) {
      case DETECTION_STATUS_ENUM.ACTIVE:
        return "bg-danger-600";
      case DETECTION_STATUS_ENUM.PERSISTENT || DETECTION_STATUS_ENUM.RESOLVING:
        return "bg-warning-500";
      case DETECTION_STATUS_ENUM.RESOLVED:
        return "bg-success-500";
      default:
        return "bg-gray-300";
    }
  };

  const getStatusText = (status: DETECTION_STATUS_ENUM) => {
    switch (status) {
      case DETECTION_STATUS_ENUM.ACTIVE:
        return "발생";
      case DETECTION_STATUS_ENUM.PERSISTENT || DETECTION_STATUS_ENUM.RESOLVING:
        return "조치중";
      case DETECTION_STATUS_ENUM.RESOLVED:
        return "완료";
      default:
        return "-";
    }
  };

  const getStatusBadge = (
    status?: DETECTION_STATUS_ENUM,
    complete?: boolean,
  ) => {
    switch (status) {
      case DETECTION_STATUS_ENUM.ACTIVE:
        return (
          <Badge status="error" size={"sm"} className={"bg-danger-600"}>
            발생
          </Badge>
        );
      case DETECTION_STATUS_ENUM.PERSISTENT || DETECTION_STATUS_ENUM.RESOLVING:
        return (
          <Badge
            status="warning"
            size={"sm"}
            className={`${complete ? "" : "bg-gray-300"}`}
          >
            조치중
          </Badge>
        );
      case DETECTION_STATUS_ENUM.RESOLVED:
        return (
          <Badge
            status="success"
            size={"sm"}
            className={`${complete ? "" : "bg-gray-300"}`}
          >
            완료
          </Badge>
        );
      default:
        return <Badge size={"sm"}>알 수 없음</Badge>;
    }
  };

  return (
    <div className={`border rounded-lg mb-2 ${isExpanded ? "bg-blue-50" : ""}`}>
      <div className="p-3 cursor-pointer" onClick={onToggle}>
        <div className="flex flex-col items-start justify-between">
          <Text bold className="text-xs mb-2">
            {detectionDetail?.data?.detection.conditionName}
          </Text>
          <div className="flex items-center justify-between gap-2">
            {detectionDetail?.data?.events.map((event, index) => (
              <div key={event.id} className="flex items-center">
                {getStatusBadge(event.newStatus, !!event.previousStatus)}
                {detectionDetail?.data?.events &&
                  index < detectionDetail?.data?.events.length - 1 && (
                    <div className="mx-2 text-gray-400">—</div>
                  )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {isExpanded &&
        detectionDetail?.data &&
        detectionDetail?.data.events.length > 0 && (
          <div className="px-6 pb-3 border-t border-gray-100 py-2">
            {/* 모든 단계 상세 정보 */}
            <div className="space-y-3">
              {detectionDetail?.data?.events.map((event, index) => (
                <div
                  key={event.previousStatus}
                  className="flex items-start justify-center gap-3"
                >
                  {/* 단계 표시 라인 */}
                  <div className="flex flex-col items-center mt-1">
                    <div
                      className={`w-3 h-3 rounded-full border-2 border-white ${event.newStatus ? getStatusColor(event.newStatus) : ""}`}
                    />
                    {detectionDetail?.data?.events &&
                      index < detectionDetail?.data?.events.length - 1 && (
                        <div className="w-0.5 h-8 bg-gray-200 mt-1" />
                      )}
                  </div>

                  {/* 단계 내용 */}
                  <div className="flex-1 pb-2">
                    <div className="flex items-center gap-2 mb-1">
                      <Text
                        className={`text-sm font-medium ${
                          !!event.newStatus ? "text-gray-900" : "text-gray-400"
                        }`}
                      >
                        {!!event.newStatus
                          ? getStatusText(event.newStatus)
                          : "-"}
                      </Text>
                      {!!event.newStatus && (
                        <Text className="text-xs text-gray-500">
                          {displayDateTime(event.occurredAt)}
                        </Text>
                      )}
                    </div>
                    <Text
                      size={"xs"}
                      className={`${
                        !!event.newStatus ? "text-gray-600" : "text-gray-400"
                      }`}
                    >
                      {event.comment}
                    </Text>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
    </div>
  );
};

export default EscalationAlertItem;
