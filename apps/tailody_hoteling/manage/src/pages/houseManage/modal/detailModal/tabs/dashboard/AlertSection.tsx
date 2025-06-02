import { Badge, Card, Text } from "@repo/ui";
import * as React from "react";
import { useQuery } from "@tanstack/react-query";
import { getNotifications } from "@repo/api";
import { NOTICE_ENUM } from "@repo/api/@types/notification.ts";

const getMetricLabel = (alertType: NOTICE_ENUM) => {
  switch (alertType) {
    case NOTICE_ENUM.INFO:
      return "success";
    case NOTICE_ENUM.CRITICAL:
      return "error";
    case NOTICE_ENUM.WARNING:
      return "warning";
    default:
      return "success";
  }
};

const AlertSection = () => {
  const { data: notificationList, isLoading: isNotificationListLoading } =
    useQuery({
      queryKey: ["getNotifications"],
      queryFn: () => getNotifications({ read: false }),
    });
  return (
    <Card
      className="flex flex-col h-full overflow-y-hidden"
      isLoading={isNotificationListLoading}
    >
      <div className="p-4 pb-2 flex-shrink-0">
        <Text variant="label" size="lg" className="mb-4">
          최근 알림
        </Text>
      </div>

      <div className="flex-1 px-4 pb-4 min-h-0 overflow-y-auto">
        <div className="space-y-3 h-full w-full">
          {!!notificationList?.data &&
          notificationList.data.content?.length > 0 ? (
            notificationList?.data?.content.map((alert) => (
              <div
                key={alert.id}
                className="flex p-3 bg-gray-50 rounded-lg border-l-4 border-l-red-400"
              >
                <div className="flex-1 flex-col justify-start items-start">
                  <div>
                    <Text size="xs" className="text-gray-500">
                      {alert.message}
                    </Text>
                  </div>
                  <Badge status={getMetricLabel(alert.type)}>
                    {alert.type}
                  </Badge>
                </div>
                <div className="flex items-start justify-between mb-2 flex-shrink-0 ml-2">
                  <Text size="xs" className="text-gray-500">
                    {alert.createdAt}
                  </Text>
                </div>
              </div>
            ))
          ) : (
            <div
              className={"flex-col  justify-center items-center h-full w-full"}
            >
              <div className={"flex-1 h-full w-full text-center"}>
                <Text className="text-gray-500" bold>
                  데이터가 없습니다.
                </Text>
              </div>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default AlertSection;
