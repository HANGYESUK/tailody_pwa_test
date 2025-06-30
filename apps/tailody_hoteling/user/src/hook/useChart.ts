// hooks/useChart.ts
import { useMemo, useState } from "react";
import TEMPERATURE_MOCKDATA from "@/constants/TEMPERATURE_MOCKDATA.ts";
import formatTimestamp from "@/utils/formatTimestamp.ts";

// 차트 데이터 타입 정의
export interface ChartDataItem {
  timestamp: number;
  date: string;
  datetime: string;
  value: number;
  dateObj: Date;
}

// 차트 통계 타입 정의
export interface ChartStats {
  min: number;
  max: number;
  average: number;
  current: number;
}

// 차트 설정 타입 정의
export interface ChartConfig {
  dateRange?: {
    startDate: Date;
    endDate: Date;
  };
  tickCount?: number;
  sampleSize?: number;
}

// 에러 타입 정의
export interface ChartError {
  message: string;
  isError: boolean;
}

// useChart 훅의 반환 타입 정의
export interface UseChartReturn {
  data: ChartDataItem[];
  xAxisTicks: number[];
  stats: ChartStats;
  isLoading: boolean;
  error: ChartError;
  setDateRange: (startDate: Date, endDate: Date) => void;
  refetch: () => void;
}

// 원본 데이터를 차트 형식으로 변환하는 함수
const transformDataForChart = (
  rawData: (string | number)[][],
): ChartDataItem[] => {
  return rawData
    .filter((item): item is [number, string] => {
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

// X축 틱 생성 함수
const generateTicksFromDateRange = (
  data: ChartDataItem[],
  count = 7,
): number[] => {
  if (!data || data.length <= 1) {
    return [];
  }

  const sortedData = [...data].sort((a, b) => a.timestamp - b.timestamp);
  const firstTimestamp = sortedData[0].timestamp;
  const lastTimestamp = sortedData[sortedData.length - 1].timestamp;

  if (firstTimestamp === lastTimestamp) {
    return [firstTimestamp];
  }

  const interval = (lastTimestamp - firstTimestamp) / (count - 1);
  const ticks: number[] = [];

  for (let i = 0; i < count; i++) {
    const tickValue = firstTimestamp + interval * i;
    ticks.push(Math.round(tickValue));
  }

  return ticks;
};

// 데이터 샘플링 함수 (대용량 데이터 최적화용)
const sampleData = (
  data: ChartDataItem[],
  maxPoints: number,
): ChartDataItem[] => {
  if (data.length <= maxPoints) {
    return data;
  }

  const step = Math.floor(data.length / maxPoints);
  const sampled: ChartDataItem[] = [];

  for (let i = 0; i < data.length; i += step) {
    sampled.push(data[i]);
  }

  // 마지막 데이터 포인트 항상 포함
  if (sampled[sampled.length - 1] !== data[data.length - 1]) {
    sampled.push(data[data.length - 1]);
  }

  return sampled;
};

// 통계 계산 함수
const calculateStats = (data: ChartDataItem[]): ChartStats => {
  if (data.length === 0) {
    return { min: 0, max: 0, average: 0, current: 0 };
  }

  const values = data.map((item) => item.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const average =
    Math.round(
      (values.reduce((sum, val) => sum + val, 0) / values.length) * 10,
    ) / 10;
  const current = values[values.length - 1];

  return { min, max, average, current };
};

// useChart 훅
export const useChart = (
  rawData?: (string | number)[][],
  config: ChartConfig = {},
): UseChartReturn => {
  const { dateRange, tickCount = 7, sampleSize = 1000 } = config;

  // 상태 관리
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<ChartError>({
    message: "",
    isError: false,
  });
  const [startDate, setStartDate] = useState<Date>(
    dateRange?.startDate ||
      new Date(new Date().setDate(new Date().getDate() - 7)),
  );
  const [endDate, setEndDate] = useState<Date>(
    dateRange?.endDate || new Date(),
  );

  // 원본 데이터 변환 (메모이제이션)
  const transformedData = useMemo(() => {
    try {
      setError({ message: "", isError: false });

      // rawData가 있으면 사용하고, 없으면 Mock 데이터 사용
      const sourceData =
        rawData || TEMPERATURE_MOCKDATA.data.data.result[0].values;
      return transformDataForChart(sourceData);
    } catch (err) {
      const errorMessage =
        err instanceof Error
          ? err.message
          : "데이터 변환 중 오류가 발생했습니다.";
      setError({ message: errorMessage, isError: true });
      return [];
    }
  }, [rawData]);

  // 날짜 범위로 필터링된 데이터 (메모이제이션)
  const filteredData = useMemo(() => {
    if (!transformedData.length) return [];

    return transformedData.filter((item) => {
      const itemDate = item.dateObj;
      return itemDate >= startDate && itemDate <= endDate;
    });
  }, [transformedData, startDate, endDate]);

  // 샘플링된 데이터 (성능 최적화)
  const sampledData = useMemo(() => {
    return sampleData(filteredData, sampleSize);
  }, [filteredData, sampleSize]);

  // X축 틱 생성 (메모이제이션)
  const xAxisTicks = useMemo(() => {
    return generateTicksFromDateRange(sampledData, tickCount);
  }, [sampledData, tickCount]);

  // 통계 계산 (메모이제이션)
  const stats = useMemo(() => {
    return calculateStats(filteredData);
  }, [filteredData]);

  // 날짜 범위 설정 함수
  const setDateRange = (newStartDate: Date, newEndDate: Date) => {
    setStartDate(newStartDate);
    setEndDate(newEndDate);
  };

  // 데이터 다시 가져오기 함수
  const refetch = () => {
    setIsLoading(true);
    // 실제 API 호출 로직이 들어갈 곳
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return {
    data: sampledData,
    xAxisTicks,
    stats,
    isLoading,
    error,
    setDateRange,
    refetch,
  };
};
