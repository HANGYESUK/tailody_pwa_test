import React, { useState } from "react";
import { IoIosArrowDown, IoMdClose } from "react-icons/io";
import useHeaderUpdate from "@/hook/useHeaderUpdate.ts";
import { useNavigate } from "react-router-dom";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardTitle,
  Text,
} from "@repo/ui";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate.ts";
import { useMutation, useQuery } from "@tanstack/react-query";
import getNotifications, {
  NOTICE_TYPE,
  SOURCE_TYPE,
} from "@/api/notification/getNotifications.ts";
import postLogout from "@/api/auth/postLogout.ts";
import putReadNotification from "@/api/notification/putReadNotification.ts";
import { METRIC_ENUM } from "@/api/metrics/getMetricsQuery.ts";
import postRegCondition from "@/api/notification/postRegCondition.ts";
import deleteNotification from "@/api/notification/deleteNotification.ts";

enum ALERT_ENUM {
  SUCCESS = "success",
  WARNING = "warning",
  ERROR = "error",
}

// 스켈레톤 UI를 위한 배열
const SKELETON_ARR = [0, 1, 2, 3];

const AlertListPage = () => {
  // State for collapsible sections
  const [houseExpanded, setHouseExpanded] = useState(true);
  const [dataExpanded, setDataExpanded] = useState(true);
  const [statusExpanded, setStatusExpanded] = useState(true);

  const navigate = useNavigate();

  useHeaderUpdate({
    showBack: true,
    title: "알림",
    handleBack: () => navigate(-1),
  });

  useBottomNavUpdate({
    isShow: false,
  });

  const {
    data: notiList,
    refetch: notiListRefetch,
    isLoading,
  } = useQuery({
    queryKey: ["getNotifications"],
    queryFn: () => getNotifications(),
  });

  const { mutateAsync: readNotification } = useMutation({
    mutationFn: (notificationId: string) => putReadNotification(notificationId),
    onSuccess: () => notiListRefetch(),
  });

  const { mutateAsync: deleNotification } = useMutation({
    mutationFn: (notificationId: string) => deleteNotification(notificationId),
    onSuccess: () => notiListRefetch(),
  });

  // House options
  const houseOptions = [
    { label: "맹방이의 하우스", value: "맹방이의 하우스" },
    { label: "고양이의 하우스", value: "고양이의 하우스" },
    { label: "강아지의 하우스", value: "강아지의 하우스" },
    { label: "고래블루하우스", value: "고래블루하우스" },
  ];

  // Data type options
  const dataOptions = [
    { label: "온도데이터", value: "온도데이터" },
    { label: "습도데이터", value: "습도데이터" },
    { label: "소음데이터", value: "소음데이터" },
    { label: "미세먼지 상태", value: "미세먼지 상태" },
  ];

  // Status options
  const statusOptions = [
    { label: "냉/난방기", value: "냉/난방기" },
    { label: "환풍기", value: "환풍기" },
    { label: "제습기", value: "제습기" },
    { label: "문 개폐", value: "문 개폐" },
  ];

  const getCardStatus = (status: NOTICE_TYPE) => {
    switch (status) {
      case NOTICE_TYPE.INFO:
        return "success";
      case NOTICE_TYPE.WARNING:
        return "warning";
      case NOTICE_TYPE.CRITICAL:
        return "error";
      default:
        return undefined;
    }
  };

  const parsedSourceType = (source: SOURCE_TYPE) => {
    switch (source) {
      case SOURCE_TYPE.NODE:
        return "하우스 알림";
      case SOURCE_TYPE.SENSOR:
        return "센서 알림";
      case SOURCE_TYPE.ACTUATOR:
        return "동작 알림";
      case SOURCE_TYPE.SYSTEM:
        return "시스템 알림";
      default:
        return "그외 알림";
    }
  };

  // Alert status colors
  const getAlertColor = (status: ALERT_ENUM) => {
    switch (status) {
      case ALERT_ENUM.WARNING:
        return "bg-orange-100 border-orange-400";
      case ALERT_ENUM.ERROR:
        return "bg-red-50 border-red-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  // Selected values for dropdowns
  const [selectedHouse, setSelectedHouse] = useState("고양이의 하우스");
  const [selectedData, setSelectedData] = useState("미세먼지 상태");
  const [selectedStatus, setSelectedStatus] = useState("개선기");

  // 알림 목록 렌더링 함수
  const renderNotificationList = () => {
    if (isLoading) {
      // 로딩 중일 때 스켈레톤 UI 표시
      return SKELETON_ARR.map((index) => (
        <Card key={index} isLoading={true}>
          <CardContent className="py-2 px-4">
            <div className="flex items-center justify-between mb-2">
              <CardTitle>
                <Text className={"font-bold"}>로딩 중...</Text>
              </CardTitle>
            </div>
            <CardDescription className="text-sm text-gray-700 whitespace-pre-line">
              <Text variant={"secondary"} className={"text-xs"}>
                알림 내용을 불러오는 중입니다.
              </Text>
            </CardDescription>
            <p className="text-xs text-gray-500 mt-1">...</p>
          </CardContent>
        </Card>
      ));
    }

    if (
      !notiList?.data?.notifications ||
      notiList.data.notifications.length === 0
    ) {
      // 알림이 없을 때 메시지 표시
      return (
        <div className="w-full flex flex-col items-center justify-center p-8 mt-6">
          <Text className="text-center text-neutral-500">알림이 없습니다.</Text>
        </div>
      );
    }

    // 알림 목록 표시
    return notiList.data.notifications.map((alert, index) => (
      <Card
        key={index}
        status={getCardStatus(alert.type)}
        onClick={() => readNotification(`${alert.id}`)}
      >
        <CardContent className="py-2 px-4">
          <div className="flex items-center justify-between mb-2">
            <CardTitle>
              <Text className={"font-bold"}>
                {parsedSourceType(alert.source_type)}
              </Text>
            </CardTitle>
            <IoMdClose
              className="text-gray-400 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation(); // 카드 클릭 이벤트가 발생하지 않도록 방지
                deleNotification(`${alert.id}`);
              }}
            />
          </div>
          <CardDescription className="text-sm text-gray-700 whitespace-pre-line">
            <Text variant={"secondary"} className={"text-xs"}>
              {alert.message}
            </Text>
          </CardDescription>
          <p className="text-xs text-gray-500 mt-1">{alert.createdAt}</p>
        </CardContent>
      </Card>
    ));
  };

  return (
    <div className="flex flex-col h-full text-gray-800 font-sans">
      {/* Filters Section */}
      <div className="flex flex-col gap-4">
        {/* House Filter */}
        <div>
          <div
            className="flex items-center justify-between mb-2 cursor-pointer"
            onClick={() => setHouseExpanded(!houseExpanded)}
          >
            <span className="font-medium">하우스</span>
            <IoIosArrowDown
              className={`transition-transform ${houseExpanded ? "" : "transform rotate-180"}`}
            />
          </div>
          {houseExpanded && (
            <div className="flex flex-wrap gap-2">
              {isLoading
                ? // 로딩 중일 때 스켈레톤 배지 표시
                  [0, 1, 2, 3].map((option) => (
                    <Badge key={option} isLoading={true} />
                  ))
                : houseOptions.map((option) => (
                    <Badge
                      key={option.value}
                      onClick={() => setSelectedHouse(option.value)}
                      variant={
                        selectedHouse === option.value ? "default" : "outline"
                      }
                      className="cursor-pointer py-2 px-3 font-bold"
                    >
                      {option.label}
                    </Badge>
                  ))}
            </div>
          )}
        </div>
        {/*TODO 환경데이터 관련 queryParams의 부재로 이후에 처리 25.02.21*/}
        {/* Status Filter */}
        <div>
          <div
            className="flex items-center justify-between mb-2 cursor-pointer"
            onClick={() => setStatusExpanded(!statusExpanded)}
          >
            <span className="font-medium">제어 상태</span>
            <IoIosArrowDown
              className={`transition-transform ${statusExpanded ? "" : "transform rotate-180"}`}
            />
          </div>
          {statusExpanded && (
            <div className="flex flex-wrap gap-2">
              {isLoading ? (
                // 로딩 중일 때 스켈레톤 배지 표시
                [0, 1, 2, 3].map((option) => (
                  <Badge key={option} isLoading={true} />
                ))
              ) : (
                <div className="flex flex-wrap gap-2">
                  {statusOptions.map((option) => (
                    <Badge
                      key={option.value}
                      onClick={() => setSelectedStatus(option.value)}
                      variant={
                        selectedStatus === option.value ? "default" : "outline"
                      }
                      className="cursor-pointer py-2 px-3 font-bold"
                    >
                      {option.label}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Alerts List */}
      <div className="mt-6 flex flex-col gap-3">{renderNotificationList()}</div>
    </div>
  );
};

export default AlertListPage;
