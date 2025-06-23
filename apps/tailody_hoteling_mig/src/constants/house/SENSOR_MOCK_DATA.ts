export enum METRIC_ENUM {
  TEMPERATURE = "TEMPERATURE",
  HUMIDITY = "HUMIDITY",
  NOISE = "NOISE",
  DUST = "DUST",
}

export type Sensor = {
  id: number;
  metricType: METRIC_ENUM;
  value: number;
  description: string | null;
  displayName: string | null;
  enrolledAt: string;
  connected: boolean;
};

export const SENSOR_MOCK_DATA: Sensor[] = [
  {
    id: 1,
    metricType: METRIC_ENUM.TEMPERATURE,
    description: "하우스 내부 온도를 측정하는 센서입니다.",
    value: 29,
    displayName: "온도 센서",
    enrolledAt: "2024-01-15T09:30:00Z",
    connected: true,
  },
  {
    id: 2,
    metricType: METRIC_ENUM.HUMIDITY,
    description: "하우스 내부 습도를 모니터링합니다.",
    displayName: "습도 센서",
    value: 29,
    enrolledAt: "2024-01-15T09:32:00Z",
    connected: true,
  },
  {
    id: 3,
    metricType: METRIC_ENUM.NOISE,
    description:
      "주변 소음 레벨을 감지하여 반려동물의 스트레스를 모니터링합니다.",
    displayName: "소음 센서",
    value: 29,
    enrolledAt: "2024-01-15T09:35:00Z",
    connected: false,
  },
  {
    id: 4,
    metricType: METRIC_ENUM.DUST,
    description: "공기 중 미세먼지 농도를 측정합니다.",
    displayName: "공기질 센서",
    value: 29,
    enrolledAt: "2024-01-15T09:38:00Z",
    connected: true,
  },
];
