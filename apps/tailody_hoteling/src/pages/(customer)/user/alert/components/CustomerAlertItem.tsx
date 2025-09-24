// ActivityListItem 컴포넌트
import { Badge, Text } from "@repo/ui";
import { Alert } from "@/pages/(customer)/user/alert/@types";

export interface AlertItemProps {
  alert: Alert;
}

const AlertItem = ({ alert }: AlertItemProps) => {
  const getStatusBadge = (type: "timeline" | "count", activity: string) => {
    return type === "timeline" ? (
      <Badge size="sm" className="bg-blue-100 text-blue-600">
        {activity}
      </Badge>
    ) : (
      <Badge size="sm" className="bg-gray-100 text-gray-600">
        {activity}
      </Badge>
    );
  };

  return (
    <div className="flex items-start gap-3 p-4 bg-white rounded-lg border border-gray-200">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-4">
          {getStatusBadge(alert.type, alert.status)}
          <Text className="font-medium">{alert.note}</Text>
        </div>
        <div className={"pl-8 flex items-center gap-4"}>
          <Text size={"sm"} variant={"secondary"} className={"font-semibold"}>
            {alert.startTime}
          </Text>
          <Text size={"sm"} variant={"secondary"} className={"font-semibold"}>
            {alert.manager}
          </Text>
        </div>
      </div>

      <div className="flex-shrink-0 text-sm text-gray-500">10분 전</div>
    </div>
  );
};

export default AlertItem;
