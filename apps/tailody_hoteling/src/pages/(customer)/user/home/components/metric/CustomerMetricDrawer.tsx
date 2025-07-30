import {
  Badge,
  Button,
  Drawer,
  LoadingComponent,
  Text,
  toastMessage,
} from "@repo/ui";
import {
  getMetricsQuery,
  getNodeMetricCurrent,
  GetNodeMetricCurrentResponse,
  METRIC_ENUM,
  METRIC_STAT_ENUM,
} from "@repo/api";
import React, { ReactNode, useEffect, useMemo, useState } from "react";
import { CHART_COLOR } from "@/@types/chart.ts";
import convertTimestampToDate from "@/utils/convertTimestampToDate.ts";
import ChartCard from "@/components/feature/chart/Chart.tsx";
import { useQuery } from "@tanstack/react-query";
import { convertDateToString } from "@/utils/convertDateToString.ts";
import { ChartDataItem } from "@/hook/useChart.ts";
import { Alert } from "@/pages/(customer)/user/alert/components/CustomerAlertItem.tsx";
import AlertList from "@/pages/(customer)/user/home/components/metric/AlertList.tsx";
import MetricInfo from "@/pages/(customer)/user/home/components/metric/MetricInfo.tsx";

const alertData: Alert[] = [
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

export type MetricStatistics = {
  AVG: number;
  MIN: number;
  MAX: number;
};

export type MetricsByUnit = {
  [unit: string]: MetricStatistics;
};

export type TransformedMetricValues = {
  [metricType: string]: MetricsByUnit;
};

interface MetricDrawerProps {
  nodeId: number;
  initStartDate?: string;
  initEndDate?: string;
  metricType: METRIC_ENUM;
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  type: METRIC_ENUM;
}

const CustomerMetricDrawer = ({
  nodeId,
  initStartDate,
  initEndDate,
  metricType,
  open,
  onClose,
  type,
  title,
}: MetricDrawerProps) => {
  const [expandedAlerts, setExpandedAlerts] = useState<Set<number>>(new Set());
  const [filteredData, setFilteredData] = useState<ChartDataItem[]>([]);
  const [startDate, setStartDate] = useState<Date>(
    initStartDate
      ? new Date(initStartDate)
      : new Date(new Date().setDate(new Date().getDate() - 7)),
  );
  const [endDate, setEndDate] = useState<Date>(
    initEndDate ? new Date(initEndDate) : new Date(),
  );

  const {
    data: nodeSpecificData,
    refetch: nodeSpecificRefetch,
    isLoading: isNodeSpecifiDataLoading,
    isError,
  } = useQuery({
    queryKey: [
      "getNodeMetricCurrent",
      metricType,
      nodeId,
      startDate,
      endDate,
      open,
    ],
    queryFn: () => getNodeMetricCurrent({ pathParams: { nodeId: nodeId } }),
    enabled: !!nodeId && !!metricType && open,
  });

  const { data: metricsList, isLoading: isMetricLoading } = useQuery({
    queryKey: ["getMetricsQuery", nodeId, startDate, endDate, open],
    queryFn: () =>
      getMetricsQuery({
        nodeId: Number(nodeId),
        from: convertDateToString(new Date(startDate)),
        to: convertDateToString(endDate),
        metricType: metricType,
      }),
    enabled: !!nodeId,
  });

  // 원본 데이터를 차트에 사용할 형식으로 변환하는 함수
  const transformDataForChart = (rawData: (string | number)[][]) => {
    return rawData
      .filter((item): item is [number, string] => {
        // 배열이 정확히 2개 요소를 가지고, 첫 번째는 number, 두 번째는 string인지 확인
        return (
          Array.isArray(item) &&
          item.length === 2 &&
          typeof item[0] === "number" &&
          typeof item[1] === "string"
        );
      })
      .map((item) => ({
        timestamp: item[0],
        date: convertTimestampToDate(item[0], "date"),
        datetime: convertTimestampToDate(item[0], "datetime"),
        value: parseFloat(item[1]),
        dateObj: new Date(item[0] * 1000),
      }));
  };

  const generateTicksFromDateRange = (
    data: ChartDataItem[],
    count = 7,
  ): number[] => {
    // 데이터가 없거나 1개 이하면 빈 배열 반환
    if (!data || data.length <= 1) {
      return [];
    }

    // 데이터의 처음과 마지막 타임스탬프 값 가져오기
    const sortedData = [...data].sort((a, b) => a.timestamp - b.timestamp);
    const firstTimestamp = sortedData[0].timestamp;
    const lastTimestamp = sortedData[sortedData.length - 1].timestamp;

    // 동일한 타임스탬프인 경우 단일 값 반환
    if (firstTimestamp === lastTimestamp) {
      return [firstTimestamp];
    }

    // 타임스탬프 간격을 count-1로 나누어 등분
    const interval = (lastTimestamp - firstTimestamp) / (count - 1);

    // 등분된 간격으로 ticks 생성
    const ticks: number[] = [];
    for (let i = 0; i < count; i++) {
      const tickValue = firstTimestamp + interval * i;
      ticks.push(Math.round(tickValue));
    }

    return ticks;
  };

  // 선택한 환경에 따라 데이터 필터링 및 날짜 범위 적용
  useEffect(() => {
    if (
      metricsList &&
      metricsList.data &&
      metricsList.data.data &&
      metricsList.data.data.result.length > 0 &&
      metricsList.data.data.result[0].values.length > 0 &&
      metricType
    ) {
      const data = transformDataForChart(
        metricsList.data.data.result[0].values,
      );

      // 날짜 범위에 맞게 데이터 필터링
      const filteredByDate = data.filter((item) => {
        const itemDate = item.dateObj;
        return itemDate >= startDate && itemDate <= endDate;
      });

      // 변경: 샘플링하지 않고 모든 데이터 사용
      setFilteredData(filteredByDate);

      // X축 눈금은 데이터의 시작과 끝을 기준으로 7개 포인트로 균등 분할
      const ticks = generateTicksFromDateRange(filteredByDate, 7);
    } else {
      return setFilteredData([]);
    }
  }, [nodeId, metricsList, metricType, startDate, endDate]);

  // Drawer가 닫힐 때 확장된 알림들 초기화
  const handleClose = () => {
    setExpandedAlerts(new Set());
    onClose();
  };

  // 알림 토글 핸들러 함수
  const handleToggleAlert = (alertId: number) => {
    console.log(`[Alert] 알림 ${alertId} 토글`);

    setExpandedAlerts((prev) => {
      const newSet = new Set(prev);

      if (newSet.has(alertId)) {
        // 이미 확장된 상태라면 접기
        newSet.delete(alertId);
        console.log(`[Alert] 알림 ${alertId} 접기`);
      } else {
        // 접혀있는 상태라면 확장
        newSet.add(alertId);
        console.log(`[Alert] 알림 ${alertId} 확장`);

        // 선택적: 해당 알림을 읽음 상태로 처리
        // 실제 구현에서는 API 호출을 통해 읽음 상태를 업데이트해야 함
        const alertToUpdate = alertData.find((alert) => alert.id === alertId);
        if (alertToUpdate && !alertToUpdate.isRead) {
          console.log(`[Alert] 알림 ${alertId} 읽음 처리`);
          // TODO: API 호출로 읽음 상태 업데이트
          // updateAlertReadStatus(alertId);
        }
      }

      return newSet;
    });
  };

  // 그래디언트 색상 및 차트 색상 설정
  const getChartColors = (envType: METRIC_ENUM) => {
    switch (envType) {
      case METRIC_ENUM.TEMPERATURE:
        return CHART_COLOR.ORANGE;
      case METRIC_ENUM.NOISE:
        return CHART_COLOR.GREEN;
      case METRIC_ENUM.DUST:
        return CHART_COLOR.PURPLE;
      case METRIC_ENUM.HUMIDITY:
        return CHART_COLOR.BLUE;
      default:
        return CHART_COLOR.ORANGE;
    }
  };

  const getEnvNameToType = (metricType: METRIC_ENUM) => {
    switch (metricType) {
      case METRIC_ENUM.TEMPERATURE:
        return "온도 데이터";
      case METRIC_ENUM.DUST:
        return "미세먼지 데이터";
      case METRIC_ENUM.HUMIDITY:
        return "습도 데이터";
      case METRIC_ENUM.NOISE:
        return "소음 데이터";
    }
  };

  const getEnvDescriptionToType = (metricType: METRIC_ENUM) => {
    switch (metricType) {
      case METRIC_ENUM.TEMPERATURE:
        return "적정온도 : 22 ~ 24";
      case METRIC_ENUM.DUST:
        return "적정농도 : 1 ~ 12";
      case METRIC_ENUM.HUMIDITY:
        return "적정습도 : 15 ~ 25";
      case METRIC_ENUM.NOISE:
        return "적정데시벨 : 12 ~ 32";
    }
  };

  // useMemo로 메트릭 데이터 최적화
  const metricMockData = useMemo(() => {
    const transformMetrics = (
      input?: GetNodeMetricCurrentResponse,
    ): TransformedMetricValues => {
      // input이 없거나 metrics가 없는 경우 빈 객체 반환
      if (!input || !input.metrics || !Array.isArray(input.metrics)) {
        return {};
      }

      const result: TransformedMetricValues = {};

      input.metrics.forEach((metric) => {
        // metric이 유효한지 확인
        if (
          !metric ||
          !metric.type ||
          metric.value === undefined ||
          metric.value === null
        ) {
          return; // 이 metric을 건너뛰고 다음으로 진행
        }

        const { type, unit, stat_type, value } = metric;

        // stat_type과 value가 유효한지 확인
        if (!stat_type || typeof value !== "number") {
          return; // 이 metric을 건너뛰고 다음으로 진행
        }

        // 메트릭 타입이 result에 없으면 초기화
        if (!result[type]) {
          result[type] = {};
        }

        // 해당 메트릭 타입의 단위가 없으면 초기화
        if (!result[type][unit]) {
          result[type][unit] = {
            AVG: 0,
            MIN: 0,
            MAX: 0,
          };
        }

        // stat_type을 대문자로 변환하여 ENUM과 매칭
        const enumKey =
          stat_type.toUpperCase() as keyof typeof METRIC_STAT_ENUM;

        // ENUM에 해당 키가 존재하는지 확인하고 값 할당
        if (enumKey in METRIC_STAT_ENUM) {
          const enumValue = METRIC_STAT_ENUM[enumKey];
          result[type][unit][enumValue] = value;
        }
      });

      return result;
    };

    return transformMetrics(nodeSpecificData?.data);
  }, [nodeSpecificData]);

  return (
    <Drawer
      open={open}
      onOpenChange={handleClose}
      style={{ maxHeight: "98vh", height: "auto" }}
      className="flex flex-col"
    >
      {isNodeSpecifiDataLoading ? (
        <div className={"h-6"}>
          <LoadingComponent fullScreen={true} />
        </div>
      ) : (
        <div className="flex flex-col h-full overflow-hidden">
          <div className="flex-1 px-2 flex-shrink-0">
            {/* Handle bar */}
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></div>

            {/* Title */}
            <div className="text-center mb-6">
              <Text variant={"label"}>{title}</Text>
            </div>

            {/* Current Temperature */}
            {nodeSpecificData?.data && (
              <MetricInfo
                metricType={metricType}
                description={getEnvDescriptionToType(metricType)}
                isError={!nodeSpecificData?.success || isError}
                metricData={metricMockData}
                // selectUnit="CELSIUS"
              />
            )}

            {nodeSpecificData?.data ? (
              !filteredData || filteredData.length === 0 ? (
                <div className="flex items-center justify-center h-full w-full">
                  <Text className="text-gray-500" bold>
                    데이터가 없습니다.
                  </Text>
                </div>
              ) : (
                <div className="mb-4">
                  <ChartCard
                    id={type}
                    title={getEnvNameToType(type)}
                    chartColor={getChartColors(type)}
                    isLoading={false}
                    filterData={filteredData}
                    error={{
                      isError: false,
                      message: "",
                    }}
                  />
                </div>
              )
            ) : null}

            {/* Alert List Card - 확장 가능한 영역 */}
            <div className="flex-1 px-2 pb-4 min-h-0 overflow-hidden">
              <AlertList
                title={
                  <Text className="text-mdtext-gray-800" bold>
                    이상 탐지
                  </Text>
                }
                nodeId={nodeId}
                metricType={metricType}
              />
            </div>
          </div>

          {/* 하단 버튼 - 항상 고정 */}
          <div className="flex gap-2 flex-shrink-0 px-2">
            <Button size="lg" className="flex-1" onClick={handleClose}>
              완료
            </Button>
          </div>
        </div>
      )}
    </Drawer>
  );
};

export default CustomerMetricDrawer;
