import React, { useEffect, useMemo, useRef, useState } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer } from "recharts";
import { ChevronRight, Home, Loader } from "lucide-react";
import {
  AirQuality,
  Badge,
  Card,
  CardContent,
  Humidity,
  Noise,
  Paw,
  Temperature,
  Text,
} from "@repo/ui";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {
  getHouseAssignment,
  getNodesMetricsStatus,
  GetNodesMetricsStatusResponse,
  getNodesStatusSummary,
  GetNodesStatusSummaryResponse,
  getNotifications,
  GetNotificationsContent,
  HOUSE_SIZE_ENUM,
  METRIC_ENUM,
  NOTICE_ENUM,
  PRODUCT_TYPE_ENUM,
} from "@repo/api";
import { useAllGroups } from "@/hook/useAllGroups.ts";
import convertStringToDate from "@/utils/convertStringToDate.ts";
import { useNavigate } from "react-router";

// 차트 데이터와 색상 설정
enum CHART_COLORS_ENUM {
  GREEN = "#22c55e",
  YELLOW = "#facc15",
  RED = "#ef4444",
  GRAY = "#6b7280",
}

type STATUS_CHART_TYPE = {
  name: string;
  value: number;
  color: CHART_COLORS_ENUM;
};

type ChartDataByMetric = {
  [key in METRIC_ENUM]?: STATUS_CHART_TYPE[];
};

// 차트 컴포넌트
const StatusChart = ({
  title,
  chartData,
  isLoading = false,
}: {
  title: string;
  chartData?: STATUS_CHART_TYPE[];
  isLoading?: boolean;
}) => {
  const Icon = (() => {
    switch (title) {
      case "온도 상태":
        return (
          <div
            className={`w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0`}
          >
            <Temperature width={20} height={20} className="w-5 h-5 " />
          </div>
        );
      case "습도 상태":
        return (
          <div
            className={`w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0`}
          >
            <Humidity width={20} height={20} />
          </div>
        );
      case "소음 상태":
        return (
          <div
            className={`w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0`}
          >
            <Noise width={20} height={20} />
          </div>
        );
      case "공기질 상태":
        return (
          <div
            className={`w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center flex-shrink-0`}
          >
            <AirQuality width={20} height={20} />
          </div>
        );
      default:
        return null;
    }
  })();

  return (
    <Card className="bg-white border-0 shadow-sm" isLoading={isLoading}>
      <CardContent className="p-3 sm:p-6">
        <div className="flex items-center justify-between">
          <Text variant={"label"} className="text-gray-700 text-center">
            {title}
          </Text>
          {Icon}
        </div>

        <div className="relative h-40 sm:h-48">
          {chartData && chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="40%"
                  cy="50%"
                  innerRadius={30}
                  outerRadius={55}
                  startAngle={90}
                  endAngle={450}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend
                  verticalAlign="middle"
                  align="right"
                  layout="vertical"
                  iconType="circle"
                  iconSize={6}
                  formatter={(value, entry) => (
                    <span className="text-xs text-gray-600">
                      {value} : {entry?.payload?.value}
                    </span>
                  )}
                  wrapperStyle={{
                    right: "0px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full">
              <Text className="text-gray-400">데이터가 없습니다</Text>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// 알림 아이템 컴포넌트
const NotificationItem = (props: GetNotificationsContent) => {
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
        return "error";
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
      case NOTICE_ENUM.PERSISTENT_WARNING:
        return {
          bg: "bg-yellow-100",
          border: "border-yellow-100",
          text: "text-yellow-500",
        };
      case NOTICE_ENUM.RESOLVED:
        return {
          bg: "bg-blue-100",
          border: "border-blue-100",
          text: "text-blue-500",
        };

      default:
        return {
          bg: "bg-gray-100",
          border: "border-gray-100",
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
              {convertStringToDate(alert.createdAt)}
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

// 센서 데이터를 차트 포맷으로 변환하는 함수
const transformSensorDataToChartFormat = (
  inputData: GetNodesMetricsStatusResponse,
): ChartDataByMetric => {
  if (!inputData || !inputData.metrics) return {};

  // 결과 객체 초기화
  const result: ChartDataByMetric = {};

  // 입력 데이터의 각 센서 타입에 대해 처리
  Object.keys(inputData.metrics).forEach((sensorType) => {
    // 타입 안전성을 위해 METRIC_ENUM 타입인지 확인
    if (Object.values(METRIC_ENUM).includes(sensorType as METRIC_ENUM)) {
      const metricType = sensorType as METRIC_ENUM;
      const statusData = inputData.metrics[metricType];

      if (statusData) {
        // 각 센서 타입별로 차트 데이터 배열 생성
        result[metricType] = [
          {
            name: "정상",
            value: statusData.normal,
            color: CHART_COLORS_ENUM.GREEN,
          },
          {
            name: "경고",
            value: statusData.warning,
            color: CHART_COLORS_ENUM.YELLOW,
          },
          {
            name: "위험",
            value: statusData.critical,
            color: CHART_COLORS_ENUM.RED,
          },
          {
            name: "미연동",
            value: statusData.unconnected,
            color: CHART_COLORS_ENUM.GRAY,
          },
        ];
      }
    }
  });

  return result;
};

// 노드 상태 요약 데이터를 차트 포맷으로 변환하는 함수
const transformStatusSummaryToChartFormat = (
  summaryData: GetNodesStatusSummaryResponse,
): STATUS_CHART_TYPE[] => {
  if (!summaryData) return [];

  return [
    {
      name: "정상",
      value: summaryData.normal,
      color: CHART_COLORS_ENUM.GREEN,
    },
    {
      name: "경고",
      value: summaryData.warning,
      color: CHART_COLORS_ENUM.YELLOW,
    },
    {
      name: "위험",
      value: summaryData.error,
      color: CHART_COLORS_ENUM.RED,
    },
  ];
};

// 메인 대시보드 컴포넌트
const ManagerDashboardPage = () => {
  const [metricStatus, setMetricStatus] = useState<ChartDataByMetric>({});
  const [statusSummaryChartData, setStatusSummaryChartData] = useState<
    STATUS_CHART_TYPE[]
  >([]);

  const navigate = useNavigate();

  const { selectedGroup } = useAllGroups();

  const observerRef = useRef<HTMLDivElement>(null);
  const notificationsContainerRef = useRef<HTMLDivElement>(null);

  // selectedGroup과 groupId가 있는 경우만 쿼리 실행
  const { data: houseAssignment, isLoading: isHouseAssignmentLoading } =
    useQuery({
      queryKey: ["getHouseAssignment", selectedGroup?.id],
      enabled: !!selectedGroup?.id,
      queryFn: () => {
        // selectedGroup?.id가 undefined가 아님을 TypeScript에게 보장
        if (selectedGroup?.id) {
          return getHouseAssignment({
            pathParams: { groupId: selectedGroup.id },
          });
        }
      },
    });

  const { data: nodesStatusSummary, isLoading: isNodesStatusSummaryLoading } =
    useQuery({
      queryKey: ["getNodesStatusSummary", selectedGroup?.id],
      enabled: !!selectedGroup?.id,
      queryFn: () => {
        if (selectedGroup?.id) {
          return getNodesStatusSummary({
            queryParams: { groupId: selectedGroup.id },
          });
        }
      },
    });

  const { data: nodesMetricsStatus, isLoading: isNodesMetricsStatusLoading } =
    useQuery({
      queryKey: ["getNodesMetricsStatus", selectedGroup?.id],
      enabled: !!selectedGroup?.id,
      queryFn: () => {
        if (selectedGroup?.id) {
          return getNodesMetricsStatus({
            queryParams: { groupId: selectedGroup.id },
          });
        }
      },
    });

  const {
    data: recentNotifications,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isRecentNotificationsLoading,
  } = useInfiniteQuery({
    queryKey: ["infiniteNotifications", selectedGroup?.id],
    enabled: !!selectedGroup?.id,
    queryFn: async ({ pageParam = 0 }) => {
      if (!selectedGroup?.id) {
        throw new Error("Group ID is required");
      }
      const response = await getNotifications({
        pathParams: {
          page: pageParam,
          size: 10,
        },
        // groupId가 필요한 경우 추가
        // groupId: selectedGroup.id,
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

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  useEffect(() => {
    if (nodesMetricsStatus?.data) {
      const transformedData = transformSensorDataToChartFormat(
        nodesMetricsStatus.data,
      );
      setMetricStatus(transformedData);
    }
  }, [nodesMetricsStatus]);

  useEffect(() => {
    if (nodesStatusSummary?.data) {
      const transformedData = transformStatusSummaryToChartFormat(
        nodesStatusSummary.data,
      );
      setStatusSummaryChartData(transformedData);
    }
  }, [nodesStatusSummary]);

  // 모든 알림 데이터 합치기
  const allNotifications = useMemo(() => {
    if (!recentNotifications) return [];
    return recentNotifications.pages.flatMap((page) => page?.content || []);
  }, [recentNotifications]);

  // selectedGroup이 없는 경우 로딩 또는 선택 안내 표시
  if (!selectedGroup) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Text className="text-gray-500 text-lg">그룹을 선택해주세요</Text>
          <Text className="text-gray-400 text-sm mt-2">
            상단에서 그룹을 선택하면 대시보드 데이터를 확인할 수 있습니다.
          </Text>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="p-6">
        {/* 상태 차트 그리드 */}
        <div className="grid grid-cols-4 gap-6 my-4">
          <StatusChart
            title="온도 상태"
            chartData={metricStatus[METRIC_ENUM.TEMPERATURE]}
            isLoading={isNodesMetricsStatusLoading}
          />
          <StatusChart
            title="습도 상태"
            chartData={metricStatus[METRIC_ENUM.HUMIDITY]}
            isLoading={isNodesMetricsStatusLoading}
          />
          <StatusChart
            title="공기질 상태"
            chartData={metricStatus[METRIC_ENUM.DUST]}
            isLoading={isNodesMetricsStatusLoading}
          />
          <StatusChart
            title="소음 상태"
            chartData={metricStatus[METRIC_ENUM.NOISE]}
            isLoading={isNodesMetricsStatusLoading}
          />
        </div>

        <div className="flex items-center justify-between gap-6 mt-4">
          <div
            className="flex flex-1 items-center justify-start mb-4 cursor-pointer"
            onClick={() => navigate("/manager/house-manage")}
          >
            <Text variant={"label"} className="text-gray-700 text-center">
              하우스 관리
            </Text>
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </div>
          <div className="flex flex-1 items-center text-left mb-4 cursor-pointer">
            <Text variant={"label"} className="text-gray-700">
              알림 목록
            </Text>
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </div>
        </div>

        {/* 하단 레이아웃: 좌측 패널과 알림 */}
        <div className="flex gap-6 h-full">
          {/* 왼쪽 패널 */}
          <div className="w-1/2 space-y-6 flex flex-col gap-2">
            {/*TODO 하우스 압실현황과 성격이 비슷하여 데모 전 숨김 처리 후 UI 변경 예정 25.07.24 */}
            {/* 활성화 현황 */}
            {/*<div className="w-1/2">*/}
            {/*  <Card*/}
            {/*    className="bg-white border-0 shadow-sm"*/}
            {/*    isLoading={isNodesStatusSummaryLoading}*/}
            {/*  >*/}
            {/*    <CardContent className="p-6">*/}
            {/*      <div className="flex items-center justify-between mb-4">*/}
            {/*        <Text*/}
            {/*          variant={"label"}*/}
            {/*          className="text-gray-700 text-center"*/}
            {/*        >*/}
            {/*          활성화 현황*/}
            {/*        </Text>*/}
            {/*        <div*/}
            {/*          className={`w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0`}*/}
            {/*        >*/}
            {/*          <Home className="w-5 h-5" />*/}
            {/*        </div>*/}
            {/*      </div>*/}
            {/*      <div className="relative h-40">*/}
            {/*        {statusSummaryChartData.length > 0 ? (*/}
            {/*          <ResponsiveContainer width="100%" height="100%">*/}
            {/*            <PieChart>*/}
            {/*              <Pie*/}
            {/*                data={statusSummaryChartData}*/}
            {/*                cx="40%"*/}
            {/*                cy="50%"*/}
            {/*                innerRadius={30}*/}
            {/*                outerRadius={55}*/}
            {/*                startAngle={90}*/}
            {/*                endAngle={450}*/}
            {/*                dataKey="value"*/}
            {/*              >*/}
            {/*                {statusSummaryChartData.map((entry, index) => (*/}
            {/*                  <Cell key={`cell-${index}`} fill={entry.color} />*/}
            {/*                ))}*/}
            {/*              </Pie>*/}
            {/*              <Legend*/}
            {/*                verticalAlign="middle"*/}
            {/*                align="right"*/}
            {/*                layout="vertical"*/}
            {/*                iconType="circle"*/}
            {/*                iconSize={8}*/}
            {/*                formatter={(value, entry) => (*/}
            {/*                  <span className="text-xs text-gray-600">*/}
            {/*                    {value} : {entry?.payload?.value}*/}
            {/*                  </span>*/}
            {/*                )}*/}
            {/*                wrapperStyle={{*/}
            {/*                  right: "0px",*/}
            {/*                }}*/}
            {/*              />*/}
            {/*            </PieChart>*/}
            {/*          </ResponsiveContainer>*/}
            {/*        ) : (*/}
            {/*          <div className="flex items-center justify-center h-full">*/}
            {/*            <Text className="text-gray-400">데이터가 없습니다</Text>*/}
            {/*          </div>*/}
            {/*        )}*/}
            {/*      </div>*/}
            {/*    </CardContent>*/}
            {/*  </Card>*/}
            {/*</div>*/}

            {/* 하우스 입실 현황 */}
            <div>
              <Card
                className="bg-white border-0 shadow-sm"
                isLoading={isHouseAssignmentLoading}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6 gap-2">
                    <div
                      className={
                        "flex flex-1 flex-col items-start justify-center"
                      }
                    >
                      <Text
                        variant={"label"}
                        className="text-gray-700 text-left"
                      >
                        하우스 입실 현황
                      </Text>
                      <Text variant={"secondary"} className={"text-xs"}>
                        활성화된 하우스만 표시됩니다.
                      </Text>
                    </div>
                  </div>
                  <div
                    className="space-y-4 w-full overflow-auto"
                    style={{ maxHeight: "400px" }}
                  >
                    {(() => {
                      // 먼저 필터링된 데이터를 변수에 할당
                      const filteredHouses = houseAssignment?.data;

                      const parsedProductName = (type: PRODUCT_TYPE_ENUM) => {
                        switch (type) {
                          case PRODUCT_TYPE_ENUM.PREMIUM:
                            return "프리미엄";
                          case PRODUCT_TYPE_ENUM.SQUARE:
                            return "스퀘어";
                          default:
                            return "알수 없음";
                        }
                      };

                      const parsedProductSize = (size: HOUSE_SIZE_ENUM) => {
                        switch (size) {
                          case HOUSE_SIZE_ENUM.SM:
                            return "SM";
                          case HOUSE_SIZE_ENUM.MD:
                            return "MD";
                          case HOUSE_SIZE_ENUM.LG:
                            return "LG";
                          case HOUSE_SIZE_ENUM.CUSTOM:
                            return "CUSTOM SIZE";
                          default:
                            return "NONE";
                        }
                      };

                      // 필터링된 데이터가 없거나 로딩 중인 경우 처리
                      if (!filteredHouses || filteredHouses.length === 0) {
                        return (
                          <div className="flex items-center justify-center py-10">
                            <Text className="text-gray-400">
                              표시할 하우스 데이터가 없습니다
                            </Text>
                          </div>
                        );
                      }

                      // 데이터가 있는 경우 매핑하여 표시
                      return filteredHouses.map((house, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Text variant={"label"} className="text-gray-700">
                              {`${parsedProductName(house.productSpec.type)} - ${parsedProductSize(house.productSpec.size)}`}
                            </Text>
                            <Text className="text-gray-900 font-semibold">
                              사용중인 하우스 : {house.stats.assigned}대
                            </Text>
                          </div>
                          <div className="relative">
                            <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-blue-500 rounded-full transition-all duration-300"
                                style={{
                                  width: `${Math.max(0, Math.min(100, (house.stats.assigned / house.stats.total) * 100))}%`,
                                }}
                              />
                            </div>
                          </div>
                          <div className="text-right">
                            <Text className={"text-xs"}>
                              입실 현황 : {house.stats.assigned} /{" "}
                              {house.stats.total}
                            </Text>
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* 오른쪽 알림 패널 */}
          <div className="w-1/2">
            <Card
              className="bg-white border-0 shadow-sm h-full"
              isLoading={isRecentNotificationsLoading}
            >
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-6">
                  <Text variant={"label"} className="text-gray-700 text-center">
                    최근 알림
                  </Text>
                </div>

                <div
                  className="space-y-4 overflow-auto flex-1"
                  ref={notificationsContainerRef}
                  style={{ maxHeight: "400px" }}
                >
                  {allNotifications.length > 0 ? (
                    <>
                      {allNotifications.map((alert) => (
                        <NotificationItem key={alert.id} {...alert} />
                      ))}
                      {/* 무한 스크롤 옵저버 요소 */}
                      <div
                        ref={observerRef}
                        className="h-4 flex items-center justify-center w-full"
                      >
                        {isFetchingNextPage && (
                          <Loader className="w-6 h-6 text-gray-400 animate-spin" />
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <Text className="text-gray-400">알림이 없습니다</Text>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboardPage;
