// 알림 아이템 컴포넌트
import { AlertItemProps, AlertStatus } from "@/@types/alert.ts";
import { Badge, Text } from "@repo/ui";

const EscalationAlertItem = ({
  alert,
  isExpanded,
  onToggle,
}: AlertItemProps) => {
  const getBorderColor = () => {
    return alert.isRead ? "border-gray-200" : "border-blue-400";
  };

  const getStatusColor = (status: AlertStatus) => {
    switch (status) {
      case "발생":
        return "bg-danger-500";
      case "조치":
        return "bg-warning-500";
      case "완료":
        return "bg-success-500";
      default:
        return "bg-gray-300";
    }
  };

  const getStatusBadge = (status?: AlertStatus, complete?: boolean) => {
    switch (status) {
      case "발생":
        return (
          <Badge
            status="error"
            size={"sm"}
            className={`${complete ? "" : "bg-gray-300"}`}
          >
            발생
          </Badge>
        );
      case "조치":
        return (
          <Badge
            status="warning"
            size={"sm"}
            className={`${complete ? "" : "bg-gray-300"}`}
          >
            조치
          </Badge>
        );
      case "완료":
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

  const getCurrentStageTime = () => {
    const currentStage = alert.stages.find(
      (stage) => stage.status === alert.currentStatus,
    );
    return currentStage?.time || "";
  };

  return (
    <div
      className={`border rounded-lg mb-2 ${getBorderColor()} ${isExpanded ? "bg-blue-50" : ""}`}
    >
      <div className="p-3 cursor-pointer" onClick={onToggle}>
        <div className="flex flex-col items-start justify-between">
          <Text bold className="text-xs mb-2">
            {alert.message}
          </Text>
          {/* 모든 단계를 Badge로 표시 (발생 - 조치 - 완료) */}
          <div className="flex items-center justify-between gap-2">
            {alert.stages.map((stage, index) => (
              <div key={stage.status} className="flex items-center">
                {getStatusBadge(stage.status, stage.completed)}
                {index < alert.stages.length - 1 && (
                  <div className="mx-2 text-gray-400">—</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="px-6 pb-3 border-t border-gray-100 py-2">
          {/* 모든 단계 상세 정보 */}
          <div className="space-y-3">
            {alert.stages.map((stage, index) => (
              <div
                key={stage.status}
                className="flex items-start justify-center gap-3"
              >
                {/* 단계 표시 라인 */}
                <div className="flex flex-col items-center mt-1">
                  <div
                    className={`w-3 h-3 rounded-full border-2 border-white ${stage.completed ? getStatusColor(stage.status) : ""}`}
                  />
                  {index < alert.stages.length - 1 && (
                    <div className="w-0.5 h-8 bg-gray-200 mt-1" />
                  )}
                </div>

                {/* 단계 내용 */}
                <div className="flex-1 pb-2">
                  <div className="flex items-center gap-2 mb-1">
                    <Text
                      className={`text-sm font-medium ${
                        stage.completed ? "text-gray-900" : "text-gray-400"
                      }`}
                    >
                      {stage.status}
                    </Text>
                    {stage.completed && (
                      <Text className="text-xs text-gray-500">
                        {stage.time}
                      </Text>
                    )}
                  </div>
                  <Text
                    size={"xs"}
                    className={`${
                      stage.completed ? "text-gray-600" : "text-gray-400"
                    }`}
                  >
                    {stage.description}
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
