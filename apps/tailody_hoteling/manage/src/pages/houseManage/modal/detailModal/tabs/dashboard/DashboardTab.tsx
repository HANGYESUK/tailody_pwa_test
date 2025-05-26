import {
  AirQuality,
  Badge,
  Button,
  Card,
  CardContent,
  Humidity,
  Noise,
  Temperature,
  Text,
} from "@repo/ui";
import { SENSOR_MOCK_DATA } from "@/constants/house/SENSOR_MOCK_DATA.ts";
import { METRIC_ENUM } from "@repo/api/@types/metric.ts";
import React from "react";

const mockPetInfo = {
  name: "럭키",
  status: "입실" as const,
  checkinTime: "2025-09-15 10:34",
  checkoutTime: "2025-09-15 10:34",
  duration: "3시간 20분",
};

const mockAlerts = [
  {
    id: "1",
    type: "알림" as const,
    message:
      "premium_mute_01의 온도가 30℃로 상승했습니다. 정상범위(20℃)를 초과 했습니다.",
    timestamp: "2025. 10. 12 오전 9시 10분",
  },
  {
    id: "2",
    type: "위험" as const,
    message:
      "premium_mute_01의 온도가 40℃로 상승했습니다. 정상범위(20℃)를 초과 했습니다.",
    timestamp: "2025. 10. 12 오전 9시 10분",
  },
  {
    id: "3",
    type: "알림" as const,
    message:
      "premium_mute_01의 온도가 30℃로 상승했습니다. 정상범위(20℃)를 초과 했습니다.",
    timestamp: "2025. 10. 12 오전 9시 10분",
  },
];

const DashboardTab = () => {
  return (
    <div className="grid grid-cols-2 gap-4 h-full min-h-0">
      {/* 상단 좌측: 실시간 영상 */}
      <Card className="flex flex-col h-full">
        <div className="p-4 pb-2 flex-shrink-0">
          <div className="flex justify-between items-center mb-4">
            <Text variant="label" size="lg">
              실시간 영상
            </Text>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <Text size="sm" className="text-gray-500">
                데이터 업데이트 - 1분전
              </Text>
            </div>
          </div>
        </div>

        <div className="flex-1 px-4 pb-2 min-h-0 flex flex-col">
          <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex-1 flex items-center justify-center mb-4 min-h-[200px]">
            <div className="text-center text-gray-500">
              <div className="w-16 h-16 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 002 2v8a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <Text size="sm" bold className="mb-1">
                네트워크 연결 오류
              </Text>
              <Text size="xs">동영상이 로딩되지 않습니다</Text>
            </div>
          </div>

          <div className="flex justify-start flex-shrink-0">
            <Button variant="default" size="sm" className="w-1/5 min-w-fit">
              상세 보기
            </Button>
          </div>
        </div>
      </Card>

      {/* 상단 우측: 현재 입실 반려동물 */}
      <Card className="flex flex-col h-full">
        <div className="p-4 pb-2 flex-shrink-0">
          <Text variant="label" size="lg" className="mb-4">
            현재 입실 반려동물
          </Text>
        </div>

        <div className="flex-1 px-4 pb-2 min-h-0 overflow-y-auto">
          <div className="text-center">
            <div className="relative mx-auto pb-4 flex items-center justify-start gap-2 border-b border-gray-100">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg flex-shrink-0">
                <span className="text-2xl">🐕</span>
              </div>
              <div className="flex-col gap-1 items-center justify-start">
                <div>
                  <Text size="sm" bold className="mb-4">
                    {mockPetInfo.name}
                  </Text>
                </div>
                <div>
                  <Text variant="secondary" size="sm">
                    강아지
                  </Text>
                </div>
                <Badge status="success">{mockPetInfo.status}</Badge>
              </div>
            </div>

            <div className="my-2 text-left">
              <div className="flex justify-between gap-2">
                <div className="flex-col flex-1 justify-start items-center">
                  <div>
                    <Text size="sm" className="text-gray-600">
                      입실시간
                    </Text>
                  </div>
                  <div>
                    <Text size="sm" bold>
                      {mockPetInfo.checkinTime}
                    </Text>
                  </div>
                </div>

                <div className="flex-col flex-1 justify-start items-start">
                  <div>
                    <Text size="sm" className="text-gray-600">
                      퇴실시간
                    </Text>
                  </div>
                  <div>
                    <Text size="sm" bold>
                      {mockPetInfo.checkoutTime}
                    </Text>
                  </div>
                </div>
              </div>

              <div className="flex-col justify-start bg-blue-50 rounded-lg p-1">
                <div>
                  <Text size="xs" className="text-blue-600 mb-1">
                    이용 시간
                  </Text>
                </div>
                <div>
                  <Text size="xl" bold className="text-blue-700">
                    {mockPetInfo.duration}
                  </Text>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 pt-2 flex-shrink-0">
          <div className="flex gap-2">
            <Button size="sm" className="flex-1" variant="destructive">
              퇴실 처리
            </Button>
            <Button variant="secondary" size="sm" className="flex-1">
              상세 보기
            </Button>
          </div>
        </div>
      </Card>

      {/* 하단 좌측: 환경 지표 */}
      <Card className="flex flex-col h-full">
        <div className="p-4 pb-2 flex-shrink-0">
          <div className="flex justify-between items-center mb-4">
            <Text variant="label" size="lg">
              환경 지표
            </Text>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <Text size="sm" className="text-gray-500">
                데이터 업데이트 - 1분전
              </Text>
            </div>
          </div>
        </div>

        <div className="flex-1 px-4 pb-2 min-h-0 flex flex-col">
          <div className="grid grid-cols-2 gap-4 mb-4 flex-1">
            {SENSOR_MOCK_DATA.sort((a, b) => {
              const order: Record<METRIC_ENUM, number> = {
                [METRIC_ENUM.TEMPERATURE]: 1,
                [METRIC_ENUM.HUMIDITY]: 2,
                [METRIC_ENUM.DUST]: 3,
                [METRIC_ENUM.NOISE]: 4,
              };
              return (
                order[a.metricType as METRIC_ENUM] -
                order[b.metricType as METRIC_ENUM]
              );
            }).map((sensor) => (
              <EnvCard
                key={sensor.id}
                nodeId={sensor.id}
                status={sensor.connected ? "success" : "error"}
                metricType={sensor.metricType as METRIC_ENUM}
                envData={sensor.value}
                isLoading={false}
                isActive={true}
                hasError={!sensor.connected}
              />
            ))}
          </div>

          <div className="flex justify-end flex-shrink-0">
            <Button size="sm" className="min-w-fit">
              지표 상세 보기
            </Button>
          </div>
        </div>
      </Card>

      {/* 하단 우측: 최근 알림 */}
      <Card className="flex flex-col h-full overflow-y-hidden">
        <div className="p-4 pb-2 flex-shrink-0">
          <Text variant="label" size="lg" className="mb-4">
            최근 알림
          </Text>
        </div>

        <div className="flex-1 px-4 pb-4 min-h-0 overflow-y-auto">
          <div className="space-y-3">
            {mockAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex p-3 bg-gray-50 rounded-lg border-l-4 border-l-red-400"
              >
                <div className="flex-1 flex-col justify-start items-start">
                  <div>
                    <Text size="xs" className="text-gray-500">
                      {alert.message}
                    </Text>
                  </div>
                  <Badge status={alert.type === "위험" ? "error" : "warning"}>
                    {alert.type}
                  </Badge>
                </div>
                <div className="flex items-start justify-between mb-2 flex-shrink-0 ml-2">
                  <Text size="xs" className="text-gray-500">
                    {alert.timestamp}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

const parsedMetricTypeIcon = (metricType: METRIC_ENUM) => {
  switch (metricType) {
    case METRIC_ENUM.TEMPERATURE:
      return (
        <Temperature
          width={20}
          height={20}
          className="w-5 h-5 text-neutral-600"
        />
      );
    case METRIC_ENUM.HUMIDITY:
      return (
        <Humidity width={20} height={20} className="w-5 h-5 text-neutral-600" />
      );
    case METRIC_ENUM.NOISE:
      return (
        <Noise width={20} height={20} className="w-5 h-5 text-neutral-600" />
      );
    case METRIC_ENUM.DUST:
      return (
        <AirQuality
          width={20}
          height={20}
          className="w-5 h-5 text-neutral-600"
        />
      );
  }
};

interface EnvCardProps {
  nodeId: number;
  status: "success" | "error";
  metricType: METRIC_ENUM;
  envData?: number;
  isLoading: boolean;
  isActive?: boolean;
  hasError?: boolean;
}

const EnvCard = ({
  metricType,
  envData,
  isActive = false,
  hasError = false,
}: EnvCardProps) => {
  const getMetricLabel = () => {
    switch (metricType) {
      case METRIC_ENUM.TEMPERATURE:
        return "온도";
      case METRIC_ENUM.HUMIDITY:
        return "습도";
      case METRIC_ENUM.NOISE:
        return "소음";
      case METRIC_ENUM.DUST:
        return "먼지";
      default:
        return "온도";
    }
  };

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

  return (
    <Card
      className="env-card h-full flex flex-col"
      status={isActive ? "success" : "error"}
      isLoading={isActive && hasError}
    >
      <CardContent className="p-4 flex-1 flex items-center">
        <div className="flex items-center justify-between gap-2 w-full">
          {parsedMetricTypeIcon(metricType)}
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Text className="text-sm text-neutral-600 text-wrap">
              {getMetricLabel()}
            </Text>
            <Text
              variant="secondary"
              size="xs"
              className="font-semibold text-wrap truncate"
            >
              {isActive ? getMetricValue(envData) : "센서 에러"}
            </Text>
          </div>
          <div className="flex-shrink-0">
            <div
              className={`w-3 h-3 rounded-lg ${isActive ? "bg-success-600" : "bg-danger-600"}`}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DashboardTab;
