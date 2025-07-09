import type { GetMetricQueryResponse } from "@repo/api";

// 현재 시간 기준으로 7일간의 온도 데이터 생성
const generateTemperatureData = (): [number, string][] => {
  const data: [number, string][] = [];
  const now = Math.floor(Date.now() / 1000); // 현재 시간을 Unix timestamp로
  const sevenDaysAgo = now - 7 * 24 * 60 * 60; // 7일 전

  // 10분 간격으로 데이터 생성 (7일 = 1008개 데이터 포인트)
  const intervalMinutes = 10;
  const intervalSeconds = intervalMinutes * 60;

  for (
    let timestamp = sevenDaysAgo;
    timestamp <= now;
    timestamp += intervalSeconds
  ) {
    // 18-26도 범위에서 자연스러운 온도 변화 생성
    const baseTemp = 22; // 기본 온도
    const dailyVariation =
      Math.sin(((timestamp - sevenDaysAgo) / (24 * 60 * 60)) * Math.PI * 2) * 2; // 일일 변화
    const randomVariation = (Math.random() - 0.5) * 3; // 랜덤 변화
    const hourlyVariation =
      Math.sin(((timestamp % (24 * 60 * 60)) / (24 * 60 * 60)) * Math.PI * 2) *
      1.5; // 시간별 변화

    const temperature =
      Math.round(
        (baseTemp + dailyVariation + randomVariation + hourlyVariation) * 10,
      ) / 10;

    // 18-26도 범위로 제한
    const clampedTemp = Math.max(18, Math.min(26, temperature));

    data.push([timestamp, clampedTemp.toString()]);
  }

  return data;
};

// Mock 데이터 생성
export const TEMPERATURE_MOCKDATA: { data: GetMetricQueryResponse } = {
  data: {
    data: {
      resultType: "matrix",
      result: [
        {
          metric: {
            __name__: "temperature",
            node_id: "22",
            serial_number: "JSN_90002",
            unit: "CELSIUS",
          },
          values: generateTemperatureData(),
        },
      ],
    },
  },
};

// 온도 통계 계산 함수
export const getTemperatureStats = (data: [number, string][]) => {
  const temperatures = data.map(([_, temp]) => parseFloat(temp));

  return {
    min: Math.min(...temperatures),
    max: Math.max(...temperatures),
    average:
      Math.round(
        (temperatures.reduce((sum, temp) => sum + temp, 0) /
          temperatures.length) *
          10,
      ) / 10,
    current: temperatures[temperatures.length - 1] || 24,
  };
};

// 사용 예시:
// const mockResponse = temperatureMockData;
// const stats = getTemperatureStats(mockResponse.data.data.result[0].values);
// console.log('Temperature Stats:', stats);

export default TEMPERATURE_MOCKDATA;
