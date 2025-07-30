import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  DateInput,
  Text,
} from "@repo/ui";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import React, { useEffect, useState } from "react";
import { METRIC_ENUM } from "@repo/api";
import { useQuery } from "@tanstack/react-query";
import { getConditions, getMetricsQuery } from "@repo/api";
import { convertDateToString } from "@/utils/convertDateToString.ts";

export interface EnvChartProps {
  envType: METRIC_ENUM;
  nodeId: number;
}

// 데이터 항목의 타입 정의
interface ChartDataItem {
  timestamp: number;
  date: string;
  datetime: string;
  value: number;
  dateObj: Date;
}

const parsedEnvName = (metricType: METRIC_ENUM) => {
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

type FormatType = "date" | "datetime";

// Unix timestamp를 날짜 및 시간 형식으로 변환하는 함수
const convertTimestampToDate = (
  timestamp: number,
  format: FormatType = "datetime",
) => {
  const date = new Date(timestamp * 1000); // 초를 밀리초로 변환

  if (format === "date") {
    const result = `${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;
    // MM-DD 형식 (예: 03-10)
    return `${result}`;
  } else {
    // MM-DD HH:mm 형식 (예: 03-10 16:09)
    return `${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")} ${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
  }
};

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

const EnvChart = ({ envType, nodeId }: EnvChartProps) => {
  const [filteredData, setFilteredData] = useState<ChartDataItem[]>([]);
  const [xAxisTicks, setXAxisTicks] = useState<number[]>([]);
  const [error, setError] = useState<string | null>(null);

  // 날짜 범위 상태
  const [startDate, setStartDate] = useState<Date>(
    new Date(new Date().setDate(new Date().getDate() - 7)),
  );
  const [endDate, setEndDate] = useState<Date>(new Date());

  const {
    data: conditionList,
    isLoading: isConditionLading,
    refetch: conditionsRefetch,
  } = useQuery({
    queryKey: ["getConditions", nodeId],
    queryFn: () => getConditions({ pathParams: { nodeId } }),
    enabled: !!nodeId,
  });

  const { data: metricsList, isLoading: isMetricLoading } = useQuery({
    queryKey: ["getMetricsQuery", nodeId, startDate, endDate],
    queryFn: () =>
      getMetricsQuery({
        nodeId: Number(nodeId),
        from: convertDateToString(startDate),
        to: convertDateToString(endDate),
        metricType: envType,
      }),
    enabled: !!nodeId,
  });

  // 선택한 환경에 따라 데이터 필터링 및 날짜 범위 적용
  useEffect(() => {
    if (
      metricsList &&
      metricsList.data &&
      metricsList.data.data &&
      metricsList.data.data.result.length > 0 &&
      metricsList.data.data.result[0].values.length > 0 &&
      envType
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

      setXAxisTicks(ticks);
    } else {
      return setFilteredData([]);
    }
  }, [nodeId, metricsList, envType, startDate, endDate]);

  const handleFromDateSelect = (date: Date | undefined) => {
    if (date) {
      // 날짜만 비교하기 위해 시간을 00:00:00으로 설정
      const selectedDate = new Date(date);
      selectedDate.setHours(0, 0, 0, 0);

      const currentEndDate = new Date(endDate);
      currentEndDate.setHours(0, 0, 0, 0);

      // startDate가 endDate보다 미래 날짜인 경우 startDate를 endDate로 설정
      if (selectedDate > currentEndDate) {
        console.log(
          "startDate가 endDate보다 미래일 수 없습니다. startDate를 endDate로 설정합니다.",
        );
        // endDate와 동일한 날짜로 설정 (시간 정보는 원본 endDate 유지)
        setEndDate(endDate);
        return;
      } else {
        setStartDate(date);
      }
    }
  };

  const handleToDateSelect = (date: Date | undefined) => {
    if (date) {
      // 날짜만 비교하기 위해 시간을 00:00:00으로 설정
      const selectedDate = new Date(date);
      selectedDate.setHours(0, 0, 0, 0);

      const currentStartDate = new Date(startDate);
      currentStartDate.setHours(0, 0, 0, 0);

      setEndDate(date);
    }
  };

  // 그래디언트 색상 및 차트 색상 설정
  const getChartColors = () => {
    switch (envType) {
      case METRIC_ENUM.TEMPERATURE:
        return {
          stroke: "#FFA500",
          gradientStart: "#FFA500",
          gradientEnd: "#FFFFFF",
        };
      case METRIC_ENUM.NOISE:
        return {
          stroke: "#4CAF50",
          gradientStart: "#4CAF50",
          gradientEnd: "#FFFFFF",
        };
      case METRIC_ENUM.DUST:
        return {
          stroke: "#2196F3",
          gradientStart: "#2196F3",
          gradientEnd: "#FFFFFF",
        };
      case METRIC_ENUM.HUMIDITY:
        return {
          stroke: "#9C27B0",
          gradientStart: "#9C27B0",
          gradientEnd: "#FFFFFF",
        };
      default:
        return {
          stroke: "#FFA500",
          gradientStart: "#FFA500",
          gradientEnd: "#FFFFFF",
        };
    }
  };

  const colors = getChartColors();

  if (isMetricLoading) {
    return (
      <Card className="bg-white border border-gray-200 rounded-xl shadow-sm w-full">
        <CardContent className="p-4">
          <div className="flex items-center justify-center h-64">
            <div className="text-gray-500">차트 로딩 중...</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="bg-white border border-gray-200 rounded-xl shadow-sm w-full">
        <CardContent className="p-4">
          <div className="flex items-center justify-center h-64">
            <div className="text-red-500">{error}</div>
          </div>
        </CardContent>
      </Card>
    );
  }
  return (
    <div className={"h-full"}>
      <div className={"flex justify-between items-center gap-4 mb-2"}>
        <div>
          <Text size="xs" className="text-gray-500">
            데이터 업데이트 - 1분전
          </Text>
        </div>
        <div className={"flex-1 flex justify-between items-center gap-2"}>
          <div>
            <DateInput
              placeholder={"시작 날짜"}
              initialValue={startDate}
              onSelectDate={handleFromDateSelect}
              maxDate={endDate}
            />
          </div>
          <div>~</div>
          <div>
            <DateInput
              placeholder={"종료 날짜"}
              initialValue={endDate}
              onSelectDate={handleToDateSelect}
              minDate={startDate} // endDate는 startDate 이전 값 선택 불가능
              disabled={!startDate} // startDate가 선택되어야 선택 가능
            />
          </div>
        </div>
      </div>
      <div className={"flex justify-between items-center gap-4 mb-2"}>
        {!filteredData || filteredData.length === 0 ? (
          <div className="flex items-center justify-center h-full w-full">
            <Text className="text-gray-500" bold>
              데이터가 없습니다.
            </Text>
          </div>
        ) : (
          <Card className="bg-white border border-gray-200 rounded-xl shadow-sm w-full">
            <CardHeader className="pt-4 pb-0 px-4">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium">
                  {parsedEnvName(envType)}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              {/* 차트 영역 */}
              <div className="h-64">
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart
                    data={filteredData}
                    margin={{ top: 20, right: 30, left: -15, bottom: 60 }}
                  >
                    <defs>
                      <linearGradient
                        id={`colorValue-${envType}`}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor={colors.gradientStart}
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor={colors.gradientEnd}
                          stopOpacity={0.1}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      horizontal={true}
                      vertical={false}
                      stroke="#f0f0f0"
                    />
                    <XAxis
                      dataKey="timestamp"
                      axisLine={true}
                      tickLine={true}
                      tick={{ fontSize: 10 }}
                      ticks={xAxisTicks}
                      tickFormatter={(value) =>
                        convertTimestampToDate(value, "date")
                      }
                      angle={-30}
                      textAnchor="end"
                      height={10}
                      type="number"
                      domain={["dataMin", "dataMax"]}
                      allowDataOverflow={false}
                    />

                    <YAxis
                      axisLine={true}
                      tickLine={false}
                      tick={{ fontSize: 10 }}
                    />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div
                              className="custom-tooltip"
                              style={{
                                backgroundColor: "white",
                                padding: "10px",
                                border: "1px solid #ccc",
                                borderRadius: "4px",
                                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                              }}
                            >
                              <p className="date">{`날짜: ${payload[0].payload.datetime || payload[0].payload.date}`}</p>
                              <p className="value">{`값: ${payload[0].value}`}</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={colors.stroke}
                      fillOpacity={1}
                      fill={`url(#colorValue-${envType})`}
                      strokeWidth={2}
                    />

                    {conditionList?.data
                      ?.filter((item) => item.metricType === envType)
                      .map((item) => {
                        return (
                          <ReferenceLine
                            y={item.metadata.thresholdValue}
                            label={{
                              position: "insideTopLeft",
                              fill:
                                item.metadata.thresholdType === "UPPER_BOUND"
                                  ? "red"
                                  : "blue",
                              fontSize: 12,
                            }}
                            stroke={
                              item.metadata.thresholdType === "UPPER_BOUND"
                                ? "red"
                                : "blue"
                            }
                            strokeDasharray="3 3"
                            ifOverflow="extendDomain"
                          />
                        );
                      })}
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default EnvChart;
