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
  CONTROL_ENUM,
  deleteNotification,
  getNotifications,
  METRIC_ENUM,
  putReadNotification,
} from "@repo/api";
import { useMyGroups } from "@/hook/useMyGroups.ts";
import NotificationItem from "@/components/feature/notification/Notification.tsx";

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
    onBack: () => navigate(-1),
  });

  const {
    data: recentNotifications,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isRecentNotificationsLoading,
    refetch: recentNotificationsRefetch,
  } = useInfiniteQuery({
    queryKey: ["infiniteNotifications"],
    queryFn: async ({ pageParam = 0 }) => {
      const response = await getNotifications({
        pathParams: {
          page: pageParam,
          size: 10,
        },
      });
      return response.data;
    },
    getNextPageParam: (lastPage) => {
      if (lastPage) {
        return lastPage?.last ? undefined : lastPage?.pageNumber + 1;
      }
      return undefined;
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
        recentNotificationsRefetch();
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
        recentNotificationsRefetch();
      },
    });

  // 모든 알림 데이터 합치기
  const allNotifications = useMemo(() => {
    if (!recentNotifications) return [];
    return recentNotifications.pages.flatMap((page) => page?.content || []);
  }, [recentNotifications]);

  // 최근 알림 무한 스크롤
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
    recentNotificationsRefetch();
  }, [searchQuery]);

  // Render notification list
  const renderNotificationList = () => {
    if (isRecentNotificationsLoading || isReadNotiPending || isDelNotiPending) {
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
        {allNotifications.map((alert) => {
          return <NotificationItem {...alert} key={alert.id} />;
        })}
      </>
    );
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
