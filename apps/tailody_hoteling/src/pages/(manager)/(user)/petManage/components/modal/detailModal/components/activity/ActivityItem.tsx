// ActivityListItem 컴포넌트
import { Activity } from "@/pages/(manager)/(user)/petManage/type";
import { Badge, Text } from "@repo/ui";

export interface ActivityListItemProps {
  activity: Activity;
}

const ActivityListItem = ({ activity }: ActivityListItemProps) => {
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
          {getStatusBadge(activity.type, activity.status)}
          <Text className="font-medium">{activity.note}</Text>
        </div>

        {activity.type === "timeline" ? (
          <div className="flex flex-col items-start gap-2 text-sm text-gray-600 my-2 pl-8">
            <div className={"flex items-center gap-4"}>
              <Text variant={"secondary"} size={"lg"} bold>
                시작
              </Text>
              <Text
                size={"sm"}
                variant={"secondary"}
                className={"font-semibold"}
              >
                {activity.startTime}
              </Text>
              <Text
                size={"sm"}
                variant={"secondary"}
                className={"font-semibold"}
              >
                {activity.manager}
              </Text>
            </div>
            <div className={"flex items-center gap-4"}>
              <Text variant={"secondary"} size={"lg"} bold>
                종료
              </Text>
              <Text
                size={"sm"}
                variant={"secondary"}
                className={"font-semibold"}
              >
                {activity.endTime}
              </Text>
              <Text
                size={"sm"}
                variant={"secondary"}
                className={"font-semibold"}
              >
                {activity.manager}
              </Text>
            </div>
          </div>
        ) : (
          <div className={"pl-8 flex items-center gap-4"}>
            <Text size={"sm"} variant={"secondary"} className={"font-semibold"}>
              {activity.startTime}
            </Text>
            <Text size={"sm"} variant={"secondary"} className={"font-semibold"}>
              {activity.manager}
            </Text>
          </div>
        )}
      </div>

      <div className="flex-shrink-0 text-sm text-gray-500">10분 전</div>
    </div>
  );
};

export default ActivityListItem;
