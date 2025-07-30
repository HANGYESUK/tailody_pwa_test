import { METRIC_ENUM } from "@repo/api";
import React, { useEffect, useState } from "react";
import { Badge, Text } from "@repo/ui";
import {
  MetricStatistics,
  TransformedMetricValues,
} from "@/pages/(customer)/user/home/components/metric/CustomerMetricDrawer.tsx";

interface MetricInfoProps {
  metricType: METRIC_ENUM;
  description?: string;
  isError: boolean;
  metricData: TransformedMetricValues; // 전체 변환된 데이터를 받음
  // TODO 단위 타입 추가 예정(* CELSIUS, PERCENT, MICROGRAM_PER_CUBIC_METER, DECIBEL)
  selectUnit?: string; // 선호하는 단위 (선택적)
}

// 지표 컴포넌트
const MetricInfo = ({
  metricType,
  description,
  isError,
  metricData,
  selectUnit,
}: MetricInfoProps) => {
  const [unit, setUnit] = useState<string>("");

  // 메트릭 타입별 기본 단위 정의
  const getDefaultUnit = (type: METRIC_ENUM): string => {
    switch (type) {
      case METRIC_ENUM.TEMPERATURE:
        return "CELSIUS";
      case METRIC_ENUM.HUMIDITY:
        return "PERCENT";
      case METRIC_ENUM.DUST:
        return "MICROGRAM_PER_CUBIC_METER";
      case METRIC_ENUM.NOISE:
        return "DECIBEL";
      default:
        return "";
    }
  };
  useEffect(() => {
    if (selectUnit) {
      setUnit(selectUnit);
    } else {
      setUnit(getDefaultUnit(metricType));
    }
  }, [metricType, metricData, selectUnit]); // props 변경 시마다 실행

  // 현재 메트릭의 데이터 가져오기
  const getCurrentMetricData = (): MetricStatistics => {
    const defaultData = { AVG: 0, MIN: 0, MAX: 0 };

    try {
      // 메트릭 타입이 존재하지 않으면 기본값 반환
      if (!metricData || !metricType || !metricData[metricType]) {
        console.log("[MetricInfo] 메트릭 데이터 없음");
        return defaultData;
      }

      if (!unit) {
        console.log("[MetricInfo] 단위 없음");
        return defaultData;
      }

      if (!metricData[metricType][unit]) {
        console.log("[MetricInfo] 해당 단위 데이터 없음");
        return defaultData;
      }

      const result = metricData[metricType][unit];
      console.log("[MetricInfo] 메트릭 데이터 조회 성공:", result);

      // 안전한 반환을 위한 검증
      return {
        AVG: typeof result?.AVG === "number" ? result.AVG : 0,
        MIN: typeof result?.MIN === "number" ? result.MIN : 0,
        MAX: typeof result?.MAX === "number" ? result.MAX : 0,
      };
    } catch (error) {
      console.error("[MetricInfo] getCurrentMetricData 에러:", error);
      return defaultData;
    }
  };

  // 단위에 따른 표시 형식 변환
  const formatValueWithUnit = (value: number, unit: string): string => {
    const formattedValue = value.toFixed(1);

    switch (unit) {
      case "CELSIUS":
        return `${formattedValue}°C`;
      case "FAHRENHEIT":
        return `${formattedValue}°F`;
      case "PERCENT":
        return `${formattedValue}%`;
      case "DECIBEL":
        return `${formattedValue}dB`;
      case "MICROGRAM_PER_CUBIC_METER":
        return `${formattedValue}μg/m³`;
      case "AQI":
        return `${formattedValue} AQI`;
      case "GRAM":
        return `${formattedValue}g`;
      case "MILIGRAM":
        return `${formattedValue}mg`;
      default:
        // 메트릭 타입에 따른 기본 단위 처리
        switch (metricType) {
          case METRIC_ENUM.TEMPERATURE:
            return `${formattedValue}°C`;
          case METRIC_ENUM.HUMIDITY:
            return `${formattedValue}%`;
          case METRIC_ENUM.NOISE:
            return `${formattedValue}dB`;
          case METRIC_ENUM.DUST:
            return `${formattedValue}μg/m³`;
          default:
            return formattedValue;
        }
    }
  };

  // 메트릭 타입에 따라 값 변경
  const getMetricValue = (data: number | undefined): string => {
    if (data === undefined || data === null) {
      return "0";
    }

    return formatValueWithUnit(data, unit);
  };

  // 현재 메트릭 데이터
  const currentData = getCurrentMetricData();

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
                  {isError ? "---" : getMetricValue(currentData.MIN)}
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
                  {isError ? "---" : getMetricValue(currentData.MAX)}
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
                  {isError ? "---" : getMetricValue(currentData.AVG)}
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
      <div className="flex flex-col items-start justify-start text-center mb-4">
        <Text
          variant={"label"}
          style={{ fontSize: "32px" }}
          className={isError ? "text-red-500" : ""}
        >
          {isError ? "---" : getMetricValue(currentData.AVG)}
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
      </div>
      {renderErrorContent()}
    </div>
  );
};

export default MetricInfo;
