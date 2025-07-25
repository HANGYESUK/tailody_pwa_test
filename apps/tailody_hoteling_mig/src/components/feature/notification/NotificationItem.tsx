// 알림 아이템 컴포넌트
import { Home } from "lucide-react";
import {
  CONTROL_ENUM,
  METRIC_ENUM,
  NOTICE_ENUM,
  NOTIFICATION_CHANNEL_ENUM,
  NOTIFICATION_STATUS_ENUM,
  SOURCE_ENUM,
} from "@repo/api";
import { Badge, Text, Paw } from "@repo/ui";
import displayDateTime from "@/utils/displayDateTime.ts";

export interface NotificationItemProps {
  id: number;
  channel: NOTIFICATION_CHANNEL_ENUM;
  type: NOTICE_ENUM;
  sourceType: SOURCE_ENUM;
  status: NOTIFICATION_STATUS_ENUM;
  read: boolean;
  createdAt: string;
  message: string;
  nodeId: string;
  resolvedAt: string | null;
  metricCautions: METRIC_ENUM[];
  controlCautions: CONTROL_ENUM[];
}

const NotificationItem = (props: NotificationItemProps) => {
  const alert = props;
  // 알림 아이콘 결정
  const Icon = alert.sourceType === "SENSOR" ? Home : Paw;

  const parsedNoticeToString = (alertType: NOTICE_ENUM) => {
    switch (alertType) {
      case NOTICE_ENUM.INFO:
        return "일반";
      case NOTICE_ENUM.WARNING:
        return "경고";
      case NOTICE_ENUM.CRITICAL:
        return "위험";
      case NOTICE_ENUM.PERSISTENT_WARNING:
        return "지속 경고";
      case NOTICE_ENUM.RESOLVED:
        return "조치 완료";
      default:
        return "알 수 없음";
    }
  };

  const parsedNoticeToStatus = (alertType: NOTICE_ENUM) => {
    switch (alertType) {
      case NOTICE_ENUM.INFO:
        return "success";
      case NOTICE_ENUM.WARNING:
        return "warning";
      case NOTICE_ENUM.CRITICAL:
        return "error";
      case NOTICE_ENUM.PERSISTENT_WARNING:
        return "warning";
      case NOTICE_ENUM.RESOLVED:
        return "success";
      default:
        return "success";
    }
  };

  // 동적 클래스 생성 대신 직접 문자열로 처리
  const getColorClass = (
    alertType: NOTICE_ENUM,
  ): { bg: string; border: string; text: string } => {
    switch (alertType) {
      case NOTICE_ENUM.INFO:
        return {
          bg: "bg-blue-100",
          border: "border-blue-100",
          text: "text-blue-500",
        };
      case NOTICE_ENUM.WARNING:
        return {
          bg: "bg-yellow-100",
          border: "border-yellow-100",
          text: "text-yellow-500",
        };
      case NOTICE_ENUM.CRITICAL:
        return {
          bg: "bg-red-100",
          border: "border-red-100",
          text: "text-red-500",
        };
      default:
        return {
          bg: "bg-blue-100",
          border: "border-blue-100",
          text: "text-blue-500",
        };
    }
  };

  // 색상 클래스 가져오기
  const colorClass = getColorClass(alert.type);

  // metricCautions와 controlCautions에 대한 안전한 처리
  const metricCautions = alert.metricCautions || [];
  const controlCautions = alert.controlCautions || [];

  return (
    <div
      key={alert.id}
      className={`rounded-xl p-4 ${colorClass.border} border shadow-sm`}
    >
      <div className="flex gap-4">
        <div
          className={`w-10 h-10 rounded-lg ${colorClass.bg} flex items-center justify-center flex-shrink-0`}
        >
          <Icon className={`w-6 h-6 ${colorClass.text}`} />
        </div>
        <div className="flex-1 space-y-3">
          <div className="flex items-center justify-between">
            <Text variant={"secondary"} className="font-bold text-lg">
              {alert.sourceType}
            </Text>
            <Text className="text-gray-500 text-sm mt-1">
              {displayDateTime(alert.createdAt)}
            </Text>
          </div>
          <div className="space-y-1 text-left">
            {alert.message && (
              <Text variant={"secondary"} className="font-semibold">
                {alert.message}
              </Text>
            )}
          </div>
          <div className={"flex items-center "}>
            {
              <div className="flex items-center justify-between gap-2">
                <Badge status={parsedNoticeToStatus(alert.type)}>
                  {parsedNoticeToString(alert.type)}
                </Badge>
                <Text variant={"secondary"} className={"font-semibold"}>
                  {alert.sourceType === "SENSOR"
                    ? `환경 • ${metricCautions.length > 0 ? metricCautions.join(", ") : "없음"}`
                    : `반려동물 • ${controlCautions.length > 0 ? controlCautions.join(", ") : "없음"}`}
                </Text>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationItem;
