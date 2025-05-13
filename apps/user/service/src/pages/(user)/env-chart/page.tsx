import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Modal,
  Select,
  Text,
  toastMessage,
  Toggle,
} from "@repo/ui";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { useNavigate, useSearchParams } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import getNodeList from "@/api/nodes/getNodeList.ts";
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
import getMetricsQuery from "@/api/metrics/getMetricsQuery.ts";
import postRegCondition from "@/api/notification/postRegCondition.ts";
import getConditions from "@/api/notification/getConditions.ts";
import { useForm } from "react-hook-form";
import patchModifiedCondition from "@/api/notification/patchModifiedConditions.ts";
import deleteCondition from "@/api/notification/deleteCondition.ts";
import { useInputError } from "@/hook/useInputError.ts";
import patchToggleCondition from "@/api/notification/patchToggleCondition.ts";
import { convertToUTCString } from "@/utils/convertToUTCString.ts";
import { convertStringToDate } from "@/utils/convertStringToDate.ts";
import getNodeDetail from "@/api/nodes/getNodeDetail.ts";
import { CONDITION_OPTION_TYPE, METRIC_ENUM } from "@/@types/metric.ts";

enum PERIOD_ENUM {
  DAY = "1일",
  WEEK = "일주일",
  MONTH = "한달",
}

// 데이터 항목의 타입 정의
interface ChartDataItem {
  timestamp: number;
  date: string;
  datetime: string;
  value: number;
  dateObj: Date;
}

const SKELETON_ARR = [0, 1, 2, 3, 4];

const EnvChartPage = () => {
  const navigate = useNavigate();
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [canSwipePrevious, setCanSwipePrevious] = useState<boolean>(true);
  const [canSwipeNext, setCanSwipeNext] = useState<boolean>(false);
  const [nodeId, setNodeId] = useState<string>("");

  // 임계치 설정 모달 상태
  const [thresholdModal, setThresholdModal] = useState<{
    isOpen: boolean;
    type: "register" | "modified";
    metricType: METRIC_ENUM | null;
    threshold?: {
      id: string;
      name: string;
      value: number;
      conditionType: CONDITION_OPTION_TYPE;
    };
  }>({
    isOpen: false,
    type: "register",
    metricType: null,
  });
  // 임계치 모달 닫기 핸들러
  const closeThresholdModal = () => {
    setThresholdModal({
      isOpen: false,
      metricType: null,
      type: "register",
    });
  };

  // 임계치 모달 열기 핸들러
  const openThresholdModal = (
    type: "register" | "modified",
    metricType: METRIC_ENUM,
    threshold?: {
      id: string;
      name: string;
      value: number;
      conditionType: CONDITION_OPTION_TYPE;
    },
  ) => {
    setThresholdModal({
      type,
      isOpen: true,
      metricType,
      threshold,
    });
  };

  const {
    data: conditionList,
    isLoading: isConditionLading,
    refetch: conditionsRefetch,
  } = useQuery({
    queryKey: ["getConditions", nodeId],
    queryFn: () => getConditions({ pathParams: { nodeId } }),
    enabled: !!nodeId,
  });

  // 초기값 설정
  const [selectedEnv, setSelectedEnv] = useState<METRIC_ENUM>(
    METRIC_ENUM.TEMPERATURE,
  );
  const [filteredData, setFilteredData] = useState<ChartDataItem[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState<PERIOD_ENUM>(
    PERIOD_ENUM.WEEK,
  );
  const [xAxisTicks, setXAxisTicks] = useState<number[]>([]);

  // 날짜 범위 상태
  const [currentEndDate, setCurrentEndDate] = useState<Date>(new Date());
  const [currentStartDate, setCurrentStartDate] = useState<Date>(() => {
    const date = new Date();
    date.setDate(date.getDate() - 6); // 기본은 일주일
    return date;
  });

  const [searchParams] = useSearchParams();

  useHeaderUpdate({
    showBack: false,
    title: "환경 차트",
    handleBack: () => navigate(-1),
  });

  // metricType 파라미터 추출
  const metricTypeParams = searchParams.get("metricType");

  // nodeId 파라미터 추출
  const nodeIdParams = searchParams.get("nodeId");

  // startDate 파라미터 추출
  const startDateParams = searchParams.get("startDate") || "";
  // endDate 파라미터 추출
  const endDatePrams = searchParams.get("endDate") || "";

  const {
    data: nodeList,
    isLoading,
    isSuccess,
  } = useQuery({
    queryKey: ["getNodeList"],
    queryFn: getNodeList,
  });

  const { data: nodeDetail } = useQuery({
    queryKey: ["getNodeDetail", nodeId],
    queryFn: () => getNodeDetail({ pathParams: { nodeId } }),
    enabled: !!nodeId,
  });

  useEffect(() => {
    if (metricTypeParams) {
      setSelectedEnv(metricTypeParams as METRIC_ENUM);
    }
    if (startDateParams) {
      setCurrentStartDate(convertStringToDate(startDateParams));
    }
    if (endDatePrams) {
      setCurrentEndDate(convertStringToDate(endDatePrams));
    }
  }, [metricTypeParams, startDateParams, endDatePrams]);

  useEffect(() => {
    if (nodeIdParams) {
      setNodeId(nodeIdParams);
      return;
    }
    if (nodeList?.data && nodeList?.data.length > 0) {
      setNodeId(`${nodeList.data[0].id}`);
      return;
    }
  }, [nodeList, nodeIdParams]);

  const { data: metricsList, isLoading: isMetricLoading } = useQuery({
    queryKey: ["getMetricsQuery", nodeId, currentStartDate, currentEndDate],
    queryFn: () =>
      getMetricsQuery({
        nodeId: Number(nodeId),
        from: convertToUTCString(currentStartDate),
        to: convertToUTCString(currentEndDate),
        metricType: selectedEnv,
      }),
    enabled: !!nodeId,
  });

  // 에러 토스트 알럿
  useEffect(() => {
    if (metricsList?.error) {
      toastMessage({
        message: metricsList.error,
        type: "error",
      });
    }
  }, [metricsList]);

  // 날짜 포맷팅 함수
  const formatDateToDisplay = (date: Date): string => {
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, "0")}.${String(date.getDate()).padStart(2, "0")}`;
  };

  // 날짜 범위 계산 함수
  const calculateDateRange = (
    endDate: Date,
    period: PERIOD_ENUM,
  ): { startDate: Date; endDate: Date } => {
    const end = new Date(endDate);
    const start = new Date(endDate);

    if (period === PERIOD_ENUM.DAY) {
      // 시작일 = 종료일 (하루)
      start.setHours(start.getHours() - 24);
    } else if (period === PERIOD_ENUM.WEEK) {
      // 시작일 = 종료일 - 6일 (총 7일)
      start.setDate(start.getDate() - 6);
    } else if (period === PERIOD_ENUM.MONTH) {
      // 시작일 = 종료일 - 29일 (총 30일)
      start.setDate(start.getDate() - 29);
    }

    return { startDate: start, endDate: end };
  };

  // 이전 기간 계산 함수
  const calculatePreviousPeriod = (
    startDate: Date,
    endDate: Date,
  ): { startDate: Date; endDate: Date } => {
    // 현재 선택된 기간이 1일인 경우 (시간 차이가 약 24시간)
    const timeDiffHours =
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60);

    if (Math.abs(timeDiffHours - 24) < 1) {
      // 약 24시간 차이가 나는 경우 (1일 기준)

      // 새 종료일 = 현재 시작일 (이전 날의 끝)
      const newEndDate = new Date(startDate);

      // 새 시작일 = 새 종료일 - 24시간 (이전 날의 시작)
      const newStartDate = new Date(newEndDate);
      newStartDate.setHours(newStartDate.getHours() - 24);

      return { startDate: newStartDate, endDate: newEndDate };
    } else {
      // 다른 기간(주, 월)에 대한 기존 로직
      const periodDays =
        Math.round(
          (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
        ) + 1;
      const newEndDate = new Date(startDate);
      newEndDate.setDate(newEndDate.getDate() - 1);

      const newStartDate = new Date(newEndDate);
      newStartDate.setDate(newStartDate.getDate() - (periodDays - 1));

      return { startDate: newStartDate, endDate: newEndDate };
    }
  };

  // 다음 기간 계산 함수
  const calculateNextPeriod = (
    startDate: Date,
    endDate: Date,
  ): { startDate: Date; endDate: Date } => {
    const periodDays =
      Math.round(
        (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
      ) + 1;
    const newStartDate = new Date(endDate);

    const isSelectedOneDay = periodDays === 2;

    newStartDate.setDate(newStartDate.getDate() + (isSelectedOneDay ? 0 : 1));

    const newEndDate = new Date(newStartDate);
    newEndDate.setDate(newEndDate.getDate() + (periodDays - 1));

    // 만약 계산된 종료일이 오늘보다 미래라면 오늘로 설정
    const today = new Date();
    if (newEndDate > today) {
      newEndDate.setTime(today.getTime());
      // 시작일도 재조정
      const tempDate = new Date(newEndDate);
      tempDate.setDate(newEndDate.getDate() - (periodDays - 1));
      newStartDate.setTime(tempDate.getTime());
    }

    return { startDate: newStartDate, endDate: newEndDate };
  };

  // 기간 변경 핸들러
  const handlePeriodChange = (period: PERIOD_ENUM): void => {
    const today = new Date();
    const { startDate, endDate } = calculateDateRange(today, period);

    setSelectedPeriod(period);
    setCurrentStartDate(startDate);
    setCurrentEndDate(endDate);
    setCanSwipePrevious(true); // 새 기간 선택 시 스와이프 가능하도록 초기화
    setCanSwipeNext(false); // 오늘 기준이므로 다음으로 스와이프 불가능
  };

  // 이전 기간으로 스와이프 처리
  const handlePreviousPeriod = (): void => {
    if (!canSwipePrevious) return;

    const { startDate, endDate } = calculatePreviousPeriod(
      currentStartDate,
      currentEndDate,
    );
    setCurrentStartDate(startDate);
    setCurrentEndDate(endDate);
    setCanSwipeNext(true); // 이전 기간으로 이동했으므로 다음으로 스와이프 가능
  };

  // 다음 기간으로 스와이프 처리
  const handleNextPeriod = (): void => {
    if (!canSwipeNext) return;

    const { startDate, endDate } = calculateNextPeriod(
      currentStartDate,
      currentEndDate,
    );
    setCurrentStartDate(startDate);
    setCurrentEndDate(endDate);

    // 다음 기간의 종료일이 오늘이면 다음 스와이프 불가능
    const today = new Date();
    const isToday =
      endDate.getDate() === today.getDate() &&
      endDate.getMonth() === today.getMonth() &&
      endDate.getFullYear() === today.getFullYear();

    if (isToday) {
      setCanSwipeNext(false);
    }
  };

  // 터치 이벤트 핸들러
  const handleTouchStart = (e: React.TouchEvent): void => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent): void => {
    if (touchStartX === null) return;

    const touchEndX = e.touches[0].clientX;
    const diff = touchStartX - touchEndX;

    // 왼쪽으로 스와이프(diff > 0)는 다음 기간으로 이동
    if (diff > 50 && canSwipeNext) {
      handleNextPeriod();
      setTouchStartX(null);
    }
    // 오른쪽으로 스와이프(diff < 0)는 이전 기간으로 이동
    else if (diff < -50 && canSwipePrevious) {
      handlePreviousPeriod();
      setTouchStartX(null);
    }
  };

  const handleTouchEnd = (): void => {
    setTouchStartX(null);
  };

  // 타임스탬프를 날짜+시간 형식으로 변환하는 함수
  const formatTickDate = (
    timestamp: number | string,
    period?: PERIOD_ENUM,
  ): string => {
    if (typeof timestamp !== "number") return timestamp as string;

    const date = new Date(timestamp * 1000);
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");

    // 1일 선택 시 시간 형식(HH:00) 표시, 그 외에는 날짜만(MM-DD) 표시
    if (period === PERIOD_ENUM.DAY) {
      return `${hours}:00`;
    } else {
      return `${month}-${day}`;
    }
  };

  const generateHourlyTicks = (date: Date, count = 7): number[] => {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const hourInterval = 24 / (count - 1);

    const ticks: number[] = [];

    for (let i = 0; i < count; i++) {
      const tickTime = new Date(startOfDay);
      tickTime.setHours(Math.round(hourInterval * i), 0, 0, 0);

      ticks.push(Math.floor(tickTime.getTime() / 1000));
    }

    return ticks;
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

  const houseOptions = nodeList?.data?.map((item) => {
    return {
      label: item.name,
      value: `${item.id}`,
    };
  }) || [{ label: "하우스가 존재하지 않습니다.", value: "-1" }];

  const envOptions = nodeDetail?.data?.sensors.map((item) => {
    return {
      label: parsedEnvName(item.metricType),
      value: item.metricType,
    };
  }) || [{ label: "하우스가 존재하지 않습니다.", value: "-1" }];

  type FormatType = "date" | "datetime";

  // Unix timestamp를 날짜 및 시간 형식으로 변환하는 함수
  const formatTimestamp = (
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
  const transformDataForChart = (rawData: [number, string][]) => {
    return rawData.map((item) => ({
      timestamp: item[0],
      date: formatTimestamp(item[0], "date"),
      datetime: formatTimestamp(item[0], "datetime"),
      value: parseFloat(item[1]),
      dateObj: new Date(item[0] * 1000),
    }));
  };

  // 선택한 환경에 따라 데이터 필터링 및 날짜 범위 적용
  useEffect(() => {
    if (
      metricsList &&
      metricsList.data &&
      metricsList.data.data &&
      metricsList.data.data.result.length > 0 &&
      metricsList.data.data.result[0].values.length > 0 &&
      selectedEnv
    ) {
      const data = transformDataForChart(
        metricsList.data.data.result[0].values,
      );

      // 날짜 범위에 맞게 데이터 필터링
      const filteredByDate = data.filter((item) => {
        const itemDate = item.dateObj;
        return itemDate >= currentStartDate && itemDate <= currentEndDate;
      });

      // 데이터 유무나 값에 관계없이 항상 이전 스와이프를 활성화
      setCanSwipePrevious(true);

      // 오늘 날짜와 현재 종료일 비교하여 다음 스와이프 가능 여부 결정
      const today = new Date();
      // 날짜만 비교 (시간 제외)
      const isToday =
        currentEndDate.getDate() === today.getDate() &&
        currentEndDate.getMonth() === today.getMonth() &&
        currentEndDate.getFullYear() === today.getFullYear();

      setCanSwipeNext(!isToday);

      // 변경: 샘플링하지 않고 모든 데이터 사용
      setFilteredData(filteredByDate);

      // X축 눈금은 데이터의 시작과 끝을 기준으로 7개 포인트로 균등 분할
      const ticks = generateTicksFromDateRange(filteredByDate, 7);

      // // 디버깅용 로그
      // console.log("선택된 기간:", selectedPeriod);
      // console.log("전체 데이터 포인트 수:", filteredByDate.length);
      // console.log("생성된 X축 ticks:", ticks);
      // console.log(
      //   "X축 ticks 표시:",
      //   ticks.map((t) => formatTickDate(t, selectedPeriod)),
      // );

      setXAxisTicks(ticks);
    } else {
      return setFilteredData([]);
    }
  }, [
    nodeId,
    metricsList,
    selectedEnv,
    currentStartDate,
    currentEndDate,
    selectedPeriod,
  ]);

  // 데이터 샘플링 함수 (주어진 기간 내에서 균등하게 n개의 데이터 포인트 선택)
  const sampleDataForPeriod = (
    data: ChartDataItem[],
    n: number,
  ): ChartDataItem[] => {
    if (data.length <= n) return data;

    const result: ChartDataItem[] = [];
    const step = (data.length - 1) / (n - 1);

    for (let i = 0; i < n; i++) {
      const index = Math.min(Math.round(i * step), data.length - 1);
      result.push(data[index]);
    }

    return result;
  };

  // 환경 옵션 변경 핸들러
  const envSelectedHandler = (envType: string): void => {
    setSelectedEnv(envType as METRIC_ENUM);

    // 현재 선택된 기간으로 날짜 범위 다시 계산
    const today = new Date();
    const { startDate, endDate } = calculateDateRange(today, selectedPeriod);

    setCurrentStartDate(startDate);
    setCurrentEndDate(endDate);
    setCanSwipePrevious(true);
    setCanSwipeNext(false); // 오늘 기준이므로 다음으로 스와이프 불가능
  };

  const { mutateAsync: toggleCondition, isPending: toggleIsPending } =
    useMutation({
      mutationFn: ({
        conditionId,
        isActive,
      }: {
        conditionId: string;
        isActive: boolean;
      }) =>
        patchToggleCondition({
          pathParams: {
            conditionId,
          },
          bodyParams: {
            active: isActive,
          },
        }),
      onSuccess: () => {
        toastMessage({
          message: "임계치 활성화 변경",
          type: "success",
        });
        conditionsRefetch();
      },
    });

  const handleControlToggle = async (conditionId: string, active: boolean) => {
    await toggleCondition({ conditionId, isActive: active });
  };

  // 그래디언트 색상 및 차트 색상 설정
  const getChartColors = () => {
    switch (selectedEnv) {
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

  return (
    <article className="flex w-full flex-1 flex-col items-center justify-between">
      <section className="flex w-full flex-col gap-6 self-stretch">
        <div className="flex flex-col gap-2">
          <div className="flex w-full items-center justify-between gap-2">
            <Select
              options={houseOptions}
              value={nodeId}
              onValueChange={setNodeId}
              placeholder={"하우스"}
              className="flex-1"
              isLoading={isLoading}
            />
            <Select
              options={envOptions}
              value={selectedEnv}
              onValueChange={envSelectedHandler}
              placeholder={"환경 데이터"}
              className="flex-1"
              isLoading={isLoading}
            />
          </div>
        </div>
        <Card
          className="bg-white border border-gray-200 rounded-xl shadow-sm mb-4"
          isLoading={isMetricLoading || isLoading}
          skeletonProps={{ height: 422 }}
        >
          <CardHeader className="pt-4 pb-0 px-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium">
                {parsedEnvName(selectedEnv)}
              </CardTitle>
              <div className="text-sm text-gray-500">
                {formatDateToDisplay(currentStartDate)} ~{" "}
                {formatDateToDisplay(currentEndDate)}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {/* 스와이프 영역 */}
            <div
              className="relative"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* 차트 영역 */}
              <div ref={chartContainerRef} className="h-64">
                <ResponsiveContainer height={250}>
                  <AreaChart
                    data={filteredData}
                    margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
                  >
                    <defs>
                      <linearGradient
                        id="colorValue"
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
                        formatTickDate(value, selectedPeriod)
                      }
                      angle={-30}
                      textAnchor="end"
                      height={60}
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
                              }}
                            >
                              <p className="date">{`날짜: ${payload[0].payload.datetime || payload[0].payload.date}`}</p>
                              <p className="value">{`${selectedEnv.replace(" 데이터", "")}: ${payload[0].value}`}</p>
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
                      fill="url(#colorValue)"
                    />

                    {conditionList?.data
                      ?.filter((item) => item.metricType === selectedEnv)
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

              {/* 투명 오버레이 - 차트 내부에서 스와이프 동작 막음 */}
              <div
                className="absolute inset-0"
                style={{ touchAction: "pan-y", pointerEvents: "none" }}
              ></div>
            </div>

            {/* 기간 배지 영역 */}
            <div className="flex justify-center gap-2">
              <Badge
                onClick={() => handlePeriodChange(PERIOD_ENUM.DAY)}
                variant={
                  selectedPeriod === PERIOD_ENUM.DAY ? "default" : "outline"
                }
                className="cursor-pointer"
              >
                1일
              </Badge>
              <Badge
                onClick={() => handlePeriodChange(PERIOD_ENUM.WEEK)}
                variant={
                  selectedPeriod === PERIOD_ENUM.WEEK ? "default" : "outline"
                }
                className="cursor-pointer"
              >
                일주일
              </Badge>
              <Badge
                onClick={() => handlePeriodChange(PERIOD_ENUM.MONTH)}
                variant={
                  selectedPeriod === PERIOD_ENUM.MONTH ? "default" : "outline"
                }
                className="cursor-pointer"
              >
                한달
              </Badge>
            </div>

            {/* 스와이프 안내 텍스트 */}
            <div className="flex justify-center text-gray-400 text-xs mt-6 mb-6">
              {canSwipePrevious && (
                <span className="mr-2">← 스와이프(이전 데이터 보기)</span>
              )}
              {canSwipeNext && (
                <span className="ml-2">스와이프(다음 데이터 보기) →</span>
              )}
            </div>
          </CardContent>
        </Card>
      </section>

      <section
        className={
          "self-stretch w-full py-2 bg-white rounded-xl flex flex-col gap-4 mb-6"
        }
      >
        <div className={"flex justify-between items-center"}>
          <div className="text-lg font-bold">임계치 설정</div>
          <div
            className="text-sm font-semibold"
            onClick={() => {
              openThresholdModal("register", selectedEnv);
            }}
          >
            추가
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {isConditionLading
            ? SKELETON_ARR.map((item) => (
                <Card key={item} className={"w-full"} isLoading={true} />
              ))
            : conditionList?.data
                ?.filter(
                  (item) => selectedEnv && selectedEnv === item.metricType,
                )
                .map((item) => (
                  <AlertCondition
                    key={item.id}
                    title={item.name}
                    metricType={item.metricType}
                    isEnabled={item.active}
                    isPending={toggleIsPending || isConditionLading}
                    onModified={() =>
                      openThresholdModal("modified", selectedEnv, {
                        id: item.id,
                        name: item.name,
                        value: item.metadata.thresholdValue,
                        conditionType: item.metadata.thresholdType,
                      })
                    }
                    onToggle={() => handleControlToggle(item.id, !item.active)}
                  />
                ))}

          {thresholdModal.metricType && (
            <ThresholdModal
              open={thresholdModal.isOpen}
              nodeId={nodeId}
              formType={thresholdModal.type}
              metricType={thresholdModal.metricType}
              thresholds={thresholdModal.threshold}
              onClose={closeThresholdModal}
              onSuccessSubmit={() => conditionsRefetch()}
              onDeleteSuccess={() => conditionsRefetch()}
            />
          )}
        </div>
      </section>
    </article>
  );
};

export default EnvChartPage;

interface AlertConditionProps {
  title: string;
  metricType: METRIC_ENUM;
  isEnabled: boolean;
  isPending: boolean;
  onModified?: () => void;
  onToggle?: () => void;
}

const AlertCondition = ({
  title,
  metricType,
  isEnabled,
  isPending,
  onModified,
  onToggle,
}: AlertConditionProps) => {
  return (
    <Card className="w-full" isLoading={isPending}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <Text>{title}</Text>
          <div className={"flex items-center justify-center gap-2"}>
            <Button variant={"ghost"} onClick={onModified}>
              수정
            </Button>
            <Toggle checked={isEnabled} onCheckedChange={onToggle} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// 임계치 설정 모달 컴포넌트
interface ThresholdModalProps {
  open: boolean;
  nodeId: string;
  formType: "register" | "modified";
  metricType: METRIC_ENUM;
  thresholds?: {
    id: string;
    name: string;
    value: number;
    conditionType: CONDITION_OPTION_TYPE;
  };
  onClose: () => void;
  onChange?: (
    metricType: METRIC_ENUM,
    type: "min" | "max",
    value: number,
  ) => void;
  onSuccessSubmit: () => void;
  onDeleteSuccess?: () => void;
}

type ThresholdForm = {
  name: string;
  thresholdValue: number;
  thresholdType: CONDITION_OPTION_TYPE;
  conditionId: string;
};

const ThresholdModal = ({
  open,
  nodeId,
  formType,
  metricType,
  thresholds,
  onClose,
  onSuccessSubmit,
  onDeleteSuccess,
}: ThresholdModalProps) => {
  const {
    register,
    watch,
    setValue,
    handleSubmit,
    reset,
    formState: { isValid, errors },
  } = useForm<ThresholdForm>({
    mode: "all",
  });

  const { getInputError } = useInputError<ThresholdForm>({ formError: errors });

  useEffect(() => {
    register("thresholdType", {
      required: "임계 타입은 필수 값 입니다.",
    });
  }, [register]);

  useEffect(() => {
    if (thresholds) {
      reset({
        thresholdValue: thresholds.value,
        thresholdType: thresholds.conditionType,
        conditionId: thresholds.id,
        name: thresholds.name,
      });
    }
  }, [thresholds, reset]);

  const { mutateAsync: regCondition } = useMutation({
    mutationFn: (thresholdData: {
      pathParams: {
        nodeId: string;
      };
      bodyParams: {
        name: string;
        metricType: METRIC_ENUM;
        metadata: {
          thresholdType: CONDITION_OPTION_TYPE;
          thresholdValue: number;
          unit: string;
          severity: string;
        };
      };
    }) => postRegCondition(thresholdData),
  });

  const { mutateAsync: modifiedCondition } = useMutation({
    mutationFn: (thresholdData: {
      pathParams: {
        nodeId: string;
        conditionId: string;
      };
      bodyParams: {
        name: string;
        metricType: METRIC_ENUM;
        metadata: {
          thresholdType: CONDITION_OPTION_TYPE;
          thresholdValue: number;
          unit: string;
          severity: string;
        };
      };
    }) => patchModifiedCondition(thresholdData),
  });

  const { mutateAsync: delCondition } = useMutation({
    mutationFn: (conditionId: string) =>
      deleteCondition({ pathParams: { conditionId } }),
    onSuccess: () => {
      if (onDeleteSuccess) onDeleteSuccess();
      onClose();
    },
  });

  const getUnit = (type: METRIC_ENUM) => {
    switch (type) {
      case METRIC_ENUM.TEMPERATURE:
        return "°C";
      case METRIC_ENUM.HUMIDITY:
        return "%";
      case METRIC_ENUM.NOISE:
        return "dB";
      case METRIC_ENUM.DUST:
        return "μg/m³";
      default:
        return "";
    }
  };

  const conditionOptions = [
    {
      label: "상한",
      value: CONDITION_OPTION_TYPE.UPPER_BOUND,
    },
    {
      label: "하한",
      value: CONDITION_OPTION_TYPE.LOWER_BOUND,
    },
  ];

  const onSubmit = async (data: ThresholdForm) => {
    try {
      // 필요한 경우 API 직접 호출
      if (formType === "register") {
        await regCondition({
          pathParams: {
            nodeId,
          },
          bodyParams: {
            name: data.name,
            metricType,
            metadata: {
              thresholdType: data.thresholdType,
              thresholdValue: data.thresholdValue,
              unit: "CELSIUS",
              severity: "WARNING",
            },
          },
        });

        onSuccessSubmit();
      } else {
        await modifiedCondition({
          pathParams: {
            nodeId,
            conditionId: data.conditionId,
          },
          bodyParams: {
            name: data.name,
            metricType,
            metadata: {
              thresholdType: data.thresholdType as CONDITION_OPTION_TYPE, // 명시적 타입 캐스팅 추가
              thresholdValue: data.thresholdValue,
              unit: "CELSIUS",
              severity: "WARNING",
            },
          },
        });
        onSuccessSubmit();
      }

      // 성공 후 모달 닫기
      onClose();
    } catch (error) {
      console.error("임계치 설정 중 오류 발생:", error);
      // 오류 알림 처리 추가
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <form id="thresholdForm" onSubmit={handleSubmit(onSubmit)}>
        <div className="w-full">
          <Text variant="label" className="font-bold mb-4 block text-left">
            {formType === "register" ? "알림조건 추가" : "알림조건 수정"}
          </Text>

          <div className="flex flex-col gap-4 mb-4">
            <div className="flex-col items-center justify-between gap-2">
              <Text variant="label" className="mb-2 block text-left">
                임계 이름
              </Text>
              <div className="flex items-center gap-2">
                <Input
                  {...register("name", {
                    required: "임계 이름은 필수 값 입니다.",
                  })}
                  status={getInputError("name")}
                  placeholder="임계 이름을 입력해주세요"
                  className={`flex-1 ${errors.name ? "border-red-500" : ""}`}
                />
                <Text>{getUnit(metricType)}</Text>
              </div>
            </div>

            <div className="flex-col items-center justify-start gap-2">
              <Text variant="label" className="mb-2 block text-left">
                임계치
              </Text>
              <div className="flex items-center gap-2">
                <Input
                  {...register("thresholdValue", {
                    required: "임계치는 필수 값 입니다.",
                    valueAsNumber: true,
                    validate: (value) =>
                      value > 0 || "0보다 큰 값을 입력해주세요",
                  })}
                  status={getInputError("thresholdValue")}
                  type="number"
                  min={0}
                  placeholder="임계치를 입력해주세요"
                  className={`flex-1 ${errors.thresholdValue ? "border-red-500" : ""}`}
                />
                <Text>{getUnit(metricType)}</Text>
              </div>
            </div>

            <div>
              <Text variant="label" className="mb-2 block text-left">
                임계 타입
              </Text>
              <div className="flex items-center gap-2">
                <Select
                  options={conditionOptions}
                  value={watch("thresholdType")}
                  onValueChange={(value) => {
                    setValue("thresholdType", value as CONDITION_OPTION_TYPE, {
                      shouldValidate: true,
                    });
                  }}
                  placeholder="임계 타입을 선택해주세요"
                  className={`flex-1 ${errors.thresholdType ? "border-red-500" : ""}`}
                />
              </div>
              {errors.thresholdType && (
                <p className="text-red-500 text-sm mt-1">
                  임계 타입을 선택해주세요.
                </p>
              )}
            </div>
          </div>
        </div>
      </form>
      {formType === "modified" && thresholds?.id && (
        <Button
          variant={"ghost"}
          className="text-red-500"
          onClick={() => delCondition(thresholds?.id)}
        >
          삭제하기
        </Button>
      )}
      <Button
        type="submit"
        form="thresholdForm"
        className="flex-1"
        disabled={!isValid}
      >
        등록하기
      </Button>
    </Modal>
  );
};
