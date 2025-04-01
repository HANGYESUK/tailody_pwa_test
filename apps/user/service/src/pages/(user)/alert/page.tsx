import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { IoIosArrowDown, IoMdClose } from "react-icons/io";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { useNavigate } from "react-router-dom";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardTitle,
  Text,
  toastMessage,
} from "@repo/ui";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate";
import { useInfiniteQuery, useMutation } from "@tanstack/react-query";
import getNotifications, {
  CONTROL_ENUM,
  NOTICE_ENUM,
  SOURCE_ENUM,
} from "@/api/notification/getNotifications";
import putReadNotification from "@/api/notification/putReadNotification";
import deleteNotification from "@/api/notification/deleteNotification";
import { METRIC_ENUM } from "@/api/metrics/getMetricsQuery";
import getNodeList from "@/api/nodes/getNodeList";
import formatDateTime from "@/utils/formatDateTime.ts";

// 스켈레톤 UI를 위한 배열
const SKELETON_ARR = [0, 1, 2, 3, 4];
const PAGE_SIZE = 10;

type SearchQueryType = {
  nodeId: string | null;
  metricType: METRIC_ENUM | null;
  controlType: CONTROL_ENUM | null;
};

const AlertListPage = () => {
  // State for collapsible sections
  const [houseExpanded, setHouseExpanded] = useState(true);
  const [envExpanded, setEnvExpanded] = useState(true);
  const [statusExpanded, setStatusExpanded] = useState(true);

  const navigate = useNavigate();
  const loadMoreRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState<SearchQueryType>({
    nodeId: null,
    metricType: null,
    controlType: null,
  });

  useHeaderUpdate({
    showBack: true,
    title: "알림",
    handleBack: () => navigate(-1),
  });

  useBottomNavUpdate({
    isShow: false,
  });

  // Fetch node list for filters
  const { data: nodeList, isLoading: nodeListLoading } = useInfiniteQuery({
    queryKey: ["getNodeList"],
    queryFn: () => getNodeList(),
    getNextPageParam: () => undefined, // 단일 페이지로 간주
    initialPageParam: 0,
  });

  // 필터 상태를 URL 매개변수로 변환하는 함수
  const buildUrl = useCallback(
    (page = 0) => {
      const queryParts: string[] = [];

      // 검색 파라미터 추가
      if (searchQuery.nodeId) {
        queryParts.push(`nodeId=${encodeURIComponent(searchQuery.nodeId)}`);
      }

      if (searchQuery.metricType) {
        queryParts.push(
          `metricType=${encodeURIComponent(searchQuery.metricType)}`,
        );
      }

      if (searchQuery.controlType) {
        queryParts.push(
          `controlType=${encodeURIComponent(searchQuery.controlType)}`,
        );
      }

      // 페이지네이션 파라미터 추가
      queryParts.push(`page=${page}`);
      queryParts.push(`size=${PAGE_SIZE}`);

      return queryParts.length > 0 ? `?${queryParts.join("&")}` : "";
    },
    [searchQuery],
  );

  // Infinite query for notifications with pagination
  const {
    data: notificationsData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: notificationsLoading,
    refetch,
  } = useInfiniteQuery({
    queryKey: ["infiniteNotifications", searchQuery],
    queryFn: async ({ pageParam = 0 }) => {
      const url = buildUrl(pageParam);
      console.log("Fetching notifications with URL:", url);
      const response = await getNotifications(url);
      return response.data;
    },
    getNextPageParam: (lastPage) => {
      if (lastPage) {
        return lastPage?.last ? undefined : lastPage?.pageNumber + 1;
      }
    },
    initialPageParam: 0,
  });

  // Mutations for notification actions
  const { mutateAsync: readNotification, isPending: isReadNotiPending } =
    useMutation({
      mutationFn: (notificationId: string) =>
        putReadNotification(notificationId),
      onSuccess: () => {
        toastMessage({
          message: "메세지 확인 완료",
          type: "success",
        });
        refetch();
      },
    });

  const { mutateAsync: deleNotification, isPending: isDelNotiPending } =
    useMutation({
      mutationFn: (notificationId: string) =>
        deleteNotification(notificationId),
      onSuccess: () => {
        toastMessage({
          message: "메세지 삭제 완료",
          type: "success",
        });
        refetch();
      },
    });

  // Flatten notification data from all pages
  const allNotifications = useMemo(() => {
    if (!notificationsData) return [];
    return notificationsData.pages.flatMap((page) => page?.content || []);
  }, [notificationsData]);

  // Loading state
  const isLoading = useMemo(() => {
    return nodeListLoading || notificationsLoading;
  }, [nodeListLoading, notificationsLoading]);

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      {
        root: null, // viewport 기준
        rootMargin: "0px 0px 100px 0px", // 하단 100px 전에 감지
        threshold: 0.1, // 10% 이상 보이면 감지
      },
    );

    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  useEffect(() => {
    refetch();
  }, [searchQuery]);

  // Filter options
  const houseOptions = useMemo(() => {
    if (!nodeList?.pages?.[0]?.data) return [];
    return nodeList.pages[0].data.map((item) => ({
      label: item.name,
      value: `${item.id}`,
    }));
  }, [nodeList]);

  const envOptions = [
    { label: "온도데이터", value: METRIC_ENUM.TEMPERATURE },
    { label: "습도데이터", value: METRIC_ENUM.HUMIDITY },
    { label: "소음데이터", value: METRIC_ENUM.NOISE },
    { label: "미세먼지 상태", value: METRIC_ENUM.DUST },
  ];

  const statusOptions = [
    { label: "냉/난방기", value: CONTROL_ENUM.AIR_REFRESHER },
    { label: "문 개폐", value: CONTROL_ENUM.DOOR_LOCK },
  ];

  // Filter toggle functions
  const toggleNodeFilter = (nodeId: string) => {
    setSearchQuery((prev) => {
      return {
        ...prev,
        nodeId: nodeId === prev.nodeId ? null : nodeId,
      };
    });
  };

  const toggleEnvFilter = (metricType: METRIC_ENUM) => {
    setSearchQuery((prev) => {
      return {
        ...prev,
        metricType: metricType === prev.metricType ? null : metricType,
      };
    });
  };

  const toggleStatusFilter = (controlType: CONTROL_ENUM) => {
    setSearchQuery((prev) => {
      return {
        ...prev,
        controlType: controlType === prev.controlType ? null : controlType,
      };
    });
  };

  // Helper functions for card rendering
  const getCardStatus = (status: NOTICE_ENUM) => {
    switch (status) {
      case NOTICE_ENUM.INFO:
        return "success";
      case NOTICE_ENUM.WARNING:
        return "warning";
      case NOTICE_ENUM.CRITICAL:
        return "error";
      default:
        return undefined;
    }
  };

  const parsedSourceType = (source: SOURCE_ENUM) => {
    switch (source) {
      case SOURCE_ENUM.NODE:
        return "하우스 알림";
      case SOURCE_ENUM.SENSOR:
        return "센서 알림";
      case SOURCE_ENUM.ACTUATOR:
        return "동작 알림";
      case SOURCE_ENUM.SYSTEM:
        return "시스템 알림";
      default:
        return "그외 알림";
    }
  };

  // Render notification list
  const renderNotificationList = () => {
    if (isLoading || isReadNotiPending || isDelNotiPending) {
      return SKELETON_ARR.map((index) => (
        <Card key={index} skeletonProps={{ height: 82 }} isLoading={true}>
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

    if (!allNotifications.length) {
      return (
        <div className="w-full flex flex-col items-center justify-center p-8 mt-6">
          <Text className="text-center text-neutral-500">알림이 없습니다.</Text>
        </div>
      );
    }

    return allNotifications.map((alert, index) => (
      <Card
        key={`${alert.id}-${index}`}
        status={getCardStatus(alert.type)}
        onClick={async () => await readNotification(`${alert.id}`)}
      >
        <CardContent className="py-2 px-4">
          <div className="flex items-center justify-between mb-2">
            <CardTitle>
              <Text className={"font-bold"}>
                {parsedSourceType(alert.sourceType)}
              </Text>
            </CardTitle>
            <IoMdClose
              className="text-gray-400 cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                deleNotification(`${alert.id}`);
              }}
            />
          </div>
          <CardDescription className="text-sm text-gray-700 whitespace-pre-line">
            <Text variant={"secondary"} className={"text-xs"}>
              {alert.message}
            </Text>
          </CardDescription>
          <div className="flex items-center justify-between mt-1">
            <p className="text-xs text-gray-500">
              {formatDateTime(alert.createdAt)}
            </p>
            <p className="text-xs text-gray-500">
              {alert.read ? "읽음" : "읽지않음"}
            </p>
          </div>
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
            className="flex items-center justify-between py-2 cursor-pointer"
            onClick={() => setHouseExpanded(!houseExpanded)}
          >
            <span className="font-medium">하우스</span>
            <IoIosArrowDown
              className={`transition-transform ${houseExpanded ? "rotate-180" : ""}`}
            />
          </div>
          {houseExpanded && (
            <div className="flex flex-wrap gap-2">
              {isLoading
                ? SKELETON_ARR.map((option) => (
                    <Badge key={option} isLoading={true} />
                  ))
                : houseOptions?.map((option) => (
                    <Badge
                      key={option.value}
                      onClick={() => toggleNodeFilter(option.value)}
                      variant={
                        searchQuery.nodeId === option.value
                          ? "default"
                          : "outline"
                      }
                      className="cursor-pointer py-2 px-3 font-bold"
                    >
                      {option.label}
                    </Badge>
                  ))}
            </div>
          )}
        </div>

        {/* Status Filter */}
        <div>
          <div
            className="flex items-center justify-between py-2 cursor-pointer"
            onClick={() => setStatusExpanded(!statusExpanded)}
          >
            <span className="font-medium">제어 상태</span>
            <IoIosArrowDown
              className={`transition-transform ${statusExpanded ? "rotate-180" : ""}`}
            />
          </div>
          {statusExpanded && (
            <div className="flex flex-wrap gap-2">
              {isLoading
                ? SKELETON_ARR.map((option) => (
                    <Badge key={option} isLoading={true} />
                  ))
                : statusOptions.map((option) => (
                    <Badge
                      key={option.value}
                      onClick={() => toggleStatusFilter(option.value)}
                      variant={
                        searchQuery.controlType === option.value
                          ? "default"
                          : "outline"
                      }
                      className="cursor-pointer py-2 px-3 font-bold"
                    >
                      {option.label}
                    </Badge>
                  ))}
            </div>
          )}
        </div>

        {/* Env Filter */}
        <div>
          <div
            className="flex items-center justify-between py-2 cursor-pointer"
            onClick={() => setEnvExpanded(!envExpanded)}
          >
            <span className="font-medium">환경 상태</span>
            <IoIosArrowDown
              className={`transition-transform ${envExpanded ? "rotate-180" : ""}`}
            />
          </div>
          {envExpanded && (
            <div className="flex flex-wrap gap-2">
              {isLoading
                ? SKELETON_ARR.map((option) => (
                    <Badge key={option} isLoading={true} />
                  ))
                : envOptions.map((option) => (
                    <Badge
                      key={option.value}
                      onClick={() => toggleEnvFilter(option.value)}
                      variant={
                        searchQuery.metricType === option.value
                          ? "default"
                          : "outline"
                      }
                      className="cursor-pointer py-2 px-3 font-bold"
                    >
                      {option.label}
                    </Badge>
                  ))}
            </div>
          )}
        </div>
      </div>

      {/* Alerts List */}
      <div className="mt-6 flex flex-col gap-3">
        {renderNotificationList()}

        {/* 스크롤 감지용 마커 */}
        <div ref={loadMoreRef} className="w-full h-10">
          {isFetchingNextPage && (
            <div className="w-full py-4 flex justify-center">
              <div className="animate-pulse flex space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>
            </div>
          )}
        </div>

        {/* 목록 끝 메시지 */}
        {!hasNextPage && allNotifications.length > 0 && (
          <Text className="text-center text-neutral-500 py-4">
            모든 알림을 불러왔습니다.
          </Text>
        )}
      </div>
    </div>
  );
};

export default AlertListPage;
