import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
  Text,
  toastMessage,
} from "@repo/ui";
import { useInfiniteQuery, useMutation } from "@tanstack/react-query";
import useHeader from "@/hook/useHeader.ts";
import {
  deleteNotification,
  getNotifications,
  putReadNotification,
} from "@repo/api";
import { METRIC_ENUM, CONTROL_ENUM } from "@repo/api";
import mockNotificationData from "@/constants/NOTIFICATION_MOCKDATA.ts";
import CustomerAlertItem from "@/pages/(customer)/user/alert/components/CustomerAlertItem.tsx";
import { AlertData } from "@/@types/alert.ts";

// 스켈레톤 UI를 위한 배열
const SKELETON_ARR = [0, 1, 2, 3, 4];
const PAGE_SIZE = 10;

type SearchQueryType = {
  nodeId: string | null;
  metricType: METRIC_ENUM | null;
  controlType: CONTROL_ENUM | null;
};

const CustomerAlertListPage = () => {
  const navigate = useNavigate();
  const loadMoreRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState<SearchQueryType>({
    nodeId: null,
    metricType: null,
    controlType: null,
  });

  useHeader({
    showBack: true,
    title: "알림",
    handleBack: () => navigate(-1),
  });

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
      const response = await getNotifications({
        nodeId: searchQuery.nodeId as string,
        metricType: searchQuery.metricType as METRIC_ENUM,
        controlType: searchQuery.controlType as CONTROL_ENUM,
        page: pageParam,
        size: PAGE_SIZE,
      });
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
        putReadNotification({ pathParams: { notificationId } }),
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
        deleteNotification({ pathParams: { notificationId } }),
      onSuccess: () => {
        toastMessage({
          message: "메세지 삭제 완료",
          type: "success",
        });
        refetch();
      },
    });

  // 샘플 알림 데이터
  const alertData: AlertData[] = [
    {
      id: 1, // 알림 id값
      message: "온도 상한 위험 초과", // 알림 title
      currentStatus: "발생", // 현재 알림 단계(발생, 조치, 완료)
      isRead: false, // 읽음 상태
      stages: [
        // 알림 단계별 상세 내용
        {
          status: "발생", // 알림 단계
          time: "방금 · 12:30", // 알림 발생 시간
          // 알림 메세지
          description:
            "온도 센서가 위험 수준(30°C)을 초과했습니다. 즉시 확인이 필요합니다.",
          completed: true, // 해당 단계 발생 여부
        },
        {
          status: "조치",
          time: "",
          description: "온도 조절 시스템 점검 및 조치 예정",
          completed: false,
        },
        {
          status: "완료",
          time: "",
          description: "온도가 정상 범위로 복구됨",
          completed: false,
        },
      ],
    },
    {
      id: 2,
      message: "온도 상한 위험 초과",
      currentStatus: "조치",
      isRead: true,
      stages: [
        {
          status: "발생",
          time: "11:30",
          description: "온도 센서가 위험 수준(31°C)을 초과했습니다.",
          completed: true,
        },
        {
          status: "조치",
          time: "12:00",
          description:
            "기술팀이 현장에 출동하여 온도 조절 시스템을 점검 중입니다.",
          completed: true,
        },
        {
          status: "완료",
          time: "",
          description: "온도가 정상 범위로 복구됨",
          completed: false,
        },
      ],
    },
    {
      id: 3,
      message: "온도 상한 위험 초과",
      currentStatus: "완료",
      isRead: false,
      stages: [
        {
          status: "발생",
          time: "2시간 전 · 10:30",
          description: "온도 센서가 위험 수준(29°C)을 초과했습니다.",
          completed: true,
        },
        {
          status: "조치",
          time: "1시간 전 · 11:30",
          description: "냉각 시스템을 재시작하여 온도 조절을 시작했습니다.",
          completed: true,
        },
        {
          status: "완료",
          time: "30분 전 · 12:00",
          description: "온도가 정상 범위(24°C)로 복구되었습니다.",
          completed: true,
        },
      ],
    },
    {
      id: 4,
      message: "습도 하한 위험 초과",
      currentStatus: "발생",
      isRead: false,
      stages: [
        {
          status: "발생",
          time: "방금 · 12:35",
          description:
            "습도가 적정 수준(30%) 이하로 떨어졌습니다. 현재 습도: 25%",
          completed: true,
        },
        {
          status: "조치",
          time: "",
          description: "가습기 시스템 점검 및 작동 예정",
          completed: false,
        },
        {
          status: "완료",
          time: "",
          description: "습도가 정상 범위로 복구됨",
          completed: false,
        },
      ],
    },
  ];

  // Flatten notification data from all pages

  const allNotifications = mockNotificationData;

  // const allNotifications = useMemo(() => {
  //   if (!notificationsData) return [];
  //   return notificationsData.pages.flatMap((page.tsx) => page.tsx?.content || []);
  // }, [notificationsData]);

  // Loading state
  const isLoading = useMemo(() => {
    return notificationsLoading;
  }, [notificationsLoading]);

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

    return (
      <>
        {alertData.map((alert) => {
          return <CustomerAlertItem alert={alert} key={alert.id} />;
        })}
      </>
    );

    // return allNotifications.map((alert, index) => (
    //   <Card
    //     key={`${alert.id}-${index}`}
    //     status={getCardStatus(alert.type)}
    //     onClick={async () => await readNotification(`${alert.id}`)}
    //   >
    //     <CardContent className="py-2 px-4">
    //       <div className="flex items-center justify-between mb-2">
    //         <CardTitle>
    //           <Text className={"font-bold"}>
    //             {parsedSourceType(alert.sourceType)}
    //           </Text>
    //         </CardTitle>
    //         <IoMdClose
    //           className="text-gray-400 cursor-pointer"
    //           onClick={(e) => {
    //             e.stopPropagation();
    //             deleNotification(`${alert.id}`);
    //           }}
    //         />
    //       </div>
    //       <CardDescription className="text-sm text-gray-700 whitespace-pre-line">
    //         <Text variant={"secondary"} className={"text-xs"}>
    //           {alert.message}
    //         </Text>
    //       </CardDescription>
    //       <div className="flex items-center justify-between mt-1">
    //         <p className="text-xs text-gray-500">
    //           {displayDateTime(alert.createdAt)}
    //         </p>
    //         <p className="text-xs text-gray-500">
    //           {alert.read ? "읽음" : "읽지않음"}
    //         </p>
    //       </div>
    //     </CardContent>
    //   </Card>
    // ));
  };

  return (
    <div className="flex flex-col h-full text-gray-800 font-sans">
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

export default CustomerAlertListPage;
