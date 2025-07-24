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
import formatTimestamp from "@/utils/formatTimestamp.ts";
import ChartCard from "@/components/feature/chart/ChartCard.tsx";
import { useQuery } from "@tanstack/react-query";
import { convertToUTCString } from "@/utils/convertToUTCString.ts";
import { ChartDataItem } from "@/hook/useChart.ts";

// 기존 코드... (MetricInfo, AlertList 컴포넌트들은 그대로)

interface MetricInfoProps {
  value: number;
  metricType: METRIC_ENUM;
  description?: string;
  isError: boolean;
  metricValueInfo: {
    AVG: number;
    MIN: number;
    MAX: number;
  };
}

// 지표 컴포넌트
const MetricInfo = ({
  value,
  metricType,
  description,
  isError,
  metricValueInfo,
}: MetricInfoProps) => {
  // 메트릭 타입에 따라 값 변경
  const getMetricValue = (data: number | undefined) => {
    const hasData = data !== undefined;

    if (hasData) {
      const metricData = data?.toFixed(1);

      switch (metricType) {
        case METRIC_ENUM.TEMPERATURE:
          return `${hasData ? metricData : 0}°C`;
        case METRIC_ENUM.HUMIDITY:
          return `${hasData ? metricData : 0}%`;
        case METRIC_ENUM.NOISE:
          return `${hasData ? metricData : 0}dB`;
        case METRIC_ENUM.DUST:
          return `${hasData ? metricData : 0}μg/m³`;
        default:
          return `${hasData ? metricData : 0}`;
      }
    }
  };

  // 에러 상태일 때 추가 컨텐츠
  const renderErrorContent = () => {
    if (!isError)
      return (
        <div
          className={`flex flex-col flex-1 rounded-lg p-4 mb-4 ${
            isError ? "bg-gray-100 border border-gray-300" : "bg-blue-50"
          }`}
        >
          <div className="text-left mb-3">
            <Text
              className={`text-sm ${isError ? "text-gray-500" : "text-blue-600"}`}
              bold
            >
              사용중 통계
            </Text>
          </div>
          <div className="flex justify-around items-center text-center">
            <div className={"flex-1"}>
              <div>
                <Text
                  className={`text-xs mb-1 ${isError ? "text-gray-400" : "text-blue-600"}`}
                >
                  최소
                </Text>
              </div>
              <div>
                <Text className="text-gray-800 text-xs font-semibold">
                  {isError ? "---" : metricValueInfo.MIN}
                </Text>
              </div>
            </div>
            <div className={"flex-1"}>
              <div>
                <Text
                  className={`text-xs mb-1 ${isError ? "text-gray-400" : "text-blue-600"}`}
                >
                  최대
                </Text>
              </div>
              <div>
                <Text className="text-gray-800 text-xs font-semibold">
                  {isError ? "---" : metricValueInfo.MAX}
                </Text>
              </div>
            </div>
            <div className={"flex-1"}>
              <div>
                <Text
                  className={`text-xs mb-1 ${isError ? "text-gray-400" : "text-blue-600"}`}
                >
                  평균
                </Text>
              </div>
              <div>
                <Text className="text-gray-800 text-xs font-semibold">
                  {isError ? "---" : metricValueInfo.AVG}
                </Text>
              </div>
            </div>
          </div>
        </div>
      );

    return (
      <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg w-full">
        <div className="flex items-center gap-2 mb-2">
          <svg
            className="w-4 h-4 text-red-500"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          <Text className="text-red-700 text-sm font-semibold">
            센서 오류 발생
          </Text>
        </div>
        <Text className="text-red-600 text-xs">관리자에게 문의하세요.</Text>
      </div>
    );
  };

  return (
    <div className={`flex items-center gap-4 ${isError ? "opacity-90" : ""}`}>
      <div className="flex flex-col items-start justify-start text-center mb-4 w-full">
        <Text
          variant={"label"}
          style={{ fontSize: "32px" }}
          className={isError ? "text-red-500" : ""}
        >
          {isError ? "---" : getMetricValue(value)}
        </Text>
        <div className="flex items-center justify-center gap-2 mb-2">
          {isError ? (
            <Badge status="error">비정상</Badge>
          ) : (
            <Badge status="success">정상</Badge>
          )}
        </div>
        <Text variant={"secondary"} className="text-sm mb-1" bold>
          {description}
        </Text>
        {renderErrorContent()}
      </div>
    </div>
  );
};

// ENUM을 키로 사용하는 타입 정의
type MetricValuesContent = {
  [K in keyof typeof METRIC_STAT_ENUM]: number;
};

type MetricValues = {
  [key: string]: MetricValuesContent;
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
    error: nodeSpecificDataError,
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
        from: convertToUTCString(new Date(startDate)),
        to: convertToUTCString(endDate),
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
        date: formatTimestamp(item[0], "date"),
        datetime: formatTimestamp(item[0], "datetime"),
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

  useEffect(() => {
    console.error("isError", isError);
    if (nodeSpecificDataError) {
      toastMessage({
        message: nodeSpecificDataError.message,
        type: "error",
      });
    }
  }, []);

  // Drawer가 닫힐 때 확장된 알림들 초기화
  const handleClose = () => {
    setExpandedAlerts(new Set());
    onClose();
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
    ): MetricValues => {
      // input이 없거나 metrics가 없는 경우 빈 객체 반환
      if (!input || !input.metrics || !Array.isArray(input.metrics)) {
        return {};
      }

      const result: MetricValues = {};

      input.metrics.forEach((metric) => {
        // metric이 유효한지 확인
        if (!metric || !metric.type || !metric.value) {
          // console.log("[INPUT]", input);
          return; // 이 metric을 건너뛰고 다음으로 진행
        }

        const metricData = {
          [METRIC_STAT_ENUM.AVG]: 0,
          [METRIC_STAT_ENUM.MIN]: 0,
          [METRIC_STAT_ENUM.MAX]: 0,
        };

        console.error(`${metric.type} values:`, metric.value);

        // value가 유효한지 확인
        if (!metric.stat_type || typeof metric.value !== "number") {
          return; // 이 value를 건너뛰고 다음으로 진행
        }

        const enumKey =
          metric.stat_type.toUpperCase() as keyof typeof METRIC_STAT_ENUM;

        // ENUM에 해당 키가 존재하는지 확인
        if (enumKey in METRIC_STAT_ENUM) {
          const enumValue = METRIC_STAT_ENUM[enumKey];
          metricData[enumValue] = metric.value;
        }

        result[metric.type] = metricData;
      });

      return result;
    };

    return transformMetrics(nodeSpecificData?.data);
  }, [nodeSpecificData]);

  return (
    <Drawer
      open={open}
      onOpenChange={handleClose}
      style={{ maxHeight: "90vh", height: "auto" }}
      className="flex flex-col"
    >
      {isNodeSpecifiDataLoading ? (
        <div className={"h-6"}>
          <LoadingComponent fullScreen={true} />
        </div>
      ) : (
        <div className="flex flex-col h-full max-h-[90vh] overflow-hidden">
          <div className="flex-1 px-2 flex-shrink-0">
            {/* Handle bar */}
            <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></div>

            {/* Title */}
            <div className="text-center mb-6">
              <Text variant={"label"}>{title}</Text>
            </div>

            {/* Current Temperature */}
            <MetricInfo
              metricType={metricType}
              value={metricMockData[metricType]?.AVG || 0}
              description={getEnvDescriptionToType(metricType)}
              isError={true}
              metricValueInfo={
                metricMockData[metricType] || { AVG: 0, MIN: 0, MAX: 0 }
              }
            />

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
