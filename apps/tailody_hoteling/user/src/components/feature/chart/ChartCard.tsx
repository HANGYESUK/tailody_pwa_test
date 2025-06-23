import { Card, CardContent, CardHeader, CardTitle, Text } from "@repo/ui";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import React, { ReactNode, useEffect, useState } from "react";
import formatTimestamp from "@/utils/formatTimestamp.ts";
import { CHART_COLOR, ChartColor } from "@/@types/chart.ts";

// 데이터 항목의 타입 정의
interface ChartDataItem {
  timestamp: number;
  date: string;
  datetime: string;
  value: number;
  dateObj: Date;
}

export interface ChartCardProps {
  id: string | number;
  title?: ReactNode;
  filterData?: ChartDataItem[];
  chartColor?: ChartColor;
  isLoading: boolean;
  error: {
    message: string;
    isError: boolean;
  };
}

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

const ChartCard = ({
  id,
  filterData,
  title,
  chartColor = CHART_COLOR.ORANGE,
  isLoading,
  error,
}: ChartCardProps) => {
  const [filteredData, setFilteredData] = useState<ChartDataItem[]>([]);
  const [xAxisTicks, setXAxisTicks] = useState<number[]>([]);

  // 날짜 범위 상태
  const [startDate, setStartDate] = useState<Date>(
    new Date(new Date().setDate(new Date().getDate() - 7)),
  );
  const [endDate, setEndDate] = useState<Date>(new Date());

  // 선택한 환경에 따라 데이터 필터링 및 날짜 범위 적용
  useEffect(() => {
    if (
      // metricsList &&
      // metricsList.data &&
      // metricsList.data.data &&
      // metricsList.data.data.result.length > 0 &&
      // metricsList.data.data.result[0].values.length > 0 &&
      filterData
    ) {
      // 날짜 범위에 맞게 데이터 필터링
      const filteredByDate = filterData.filter((item) => {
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
  }, [filteredData, startDate, endDate]);

  if (isLoading) {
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

  if (error.isError) {
    return (
      <Card className="bg-white border border-gray-200 rounded-xl shadow-sm w-full">
        <CardContent className="p-4">
          <div className="flex items-center justify-center h-64">
            <div className="text-red-500">{error.message}</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!filteredData || filteredData.length === 0) {
    return (
      <Card className="bg-white border border-gray-200 rounded-xl shadow-sm w-full">
        <CardContent className="p-4">
          <div className="flex items-center justify-center h-64">
            <div className="text-gray-500">데이터가 없습니다.</div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card
      className="bg-white border border-gray-200 rounded-xl shadow-sm w-full"
      style={{
        boxShadow: "3px 3px 3px rgba(0, 0, 0, 0.25)",
      }}
    >
      <CardHeader className="pt-4 px-4">
        <div className="flex items-center justify-between">
          <CardTitle>
            <Text variant={"secondary"} size={"sm"} bold>
              {title}
            </Text>
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {/* 차트 영역 */}
        <div className="h-64">
          <ResponsiveContainer height={120}>
            <AreaChart
              data={filteredData}
              margin={{ top: 10, right: 20, left: -20, bottom: -10 }}
            >
              <defs>
                <linearGradient
                  id={`colorValue-${id}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor={chartColor.gradientStart}
                    stopOpacity={0.8}
                  />
                  <stop
                    offset="95%"
                    stopColor={chartColor.gradientEnd}
                    stopOpacity={0.1}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                horizontal={true}
                vertical={false}
                stroke="#3c83f6"
              />
              <XAxis
                dataKey="timestamp"
                axisLine={true}
                tick={{ fontSize: 10 }}
                ticks={xAxisTicks}
                tickFormatter={(value) => formatTimestamp(value, "date")}
                height={60}
                type="number"
                domain={["dataMin", "dataMax"]}
                allowDataOverflow={false}
              />

              <YAxis axisLine={true} tickLine={false} tick={{ fontSize: 10 }} />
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
                stroke={chartColor.stroke}
                fillOpacity={1}
                fill={`url(#colorValue-${id})`}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default ChartCard;
