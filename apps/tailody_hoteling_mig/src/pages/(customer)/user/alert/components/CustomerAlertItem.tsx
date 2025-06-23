import { Badge, Text } from "@repo/ui";

type AlertStatus = "발생" | "조치" | "완료";

export interface AlertData {
  id: number;
  message: string;
  currentStatus: AlertStatus;
  isRead: boolean;
  stages: AlertStageDetail[];
}

interface AlertItemProps {
  alert: AlertData;
}

interface AlertStageDetail {
  status: AlertStatus;
  time: string;
  description: string;
  completed: boolean;
}

// 알림 아이템 컴포넌트
const CustomerAlertItem = ({ alert }: AlertItemProps) => {
  const getBorderColor = () => {
    return alert.isRead ? "border-gray-200" : "border-blue-400";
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
    return (
      <Text variant={"secondary"} size={"xs"}>
        {currentStage?.time || "-"}
      </Text>
    );
  };

  return (
    <div className={`border rounded-lg mb-2 ${getBorderColor()}`}>
      <div className="p-3 cursor-pointer">
        <div className="flex flex-col items-start justify-between">
          <Text bold className="text-xs">
            {alert.message}
          </Text>
          {/* 모든 단계를 Badge로 표시 (발생 - 조치 - 완료) */}
          <div className="flex items-center justify-between gap-2 my-2">
            {alert.stages.map((stage, index) => (
              <div key={stage.status} className="flex items-center">
                {getStatusBadge(stage.status, stage.completed)}
                {index < alert.stages.length - 1 && (
                  <div className="mx-2 text-gray-400">—</div>
                )}
              </div>
            ))}
          </div>
          <div>{getCurrentStageTime()}</div>
        </div>
      </div>
    </div>
  );
};

export default CustomerAlertItem;
