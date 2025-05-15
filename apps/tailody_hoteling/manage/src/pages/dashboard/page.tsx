import React, { useState } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer } from "recharts";
import { ChevronRight, Home } from "lucide-react";
import {
  AirQuality,
  Badge,
  Card,
  CardContent,
  Humidity,
  Noise,
  Paw,
  Select,
  Temperature,
  Text,
} from "@repo/ui";

// 차트 데이터와 색상 설정
const chartColors = {
  green: "#22c55e",
  yellow: "#facc15",
  red: "#ef4444",
  gray: "#6b7280",
};

const chartData = [
  { name: "정상", value: 65, color: chartColors.green },
  { name: "경고", value: 20, color: chartColors.yellow },
  { name: "위험", value: 10, color: chartColors.red },
  { name: "미연결", value: 5, color: chartColors.gray },
];

// 알림 데이터
const notifications = [
  {
    id: 1,
    level: "warning",
    type: "env",
    metricType: "온도",
    icon: Home,
    title: "뮤트스케어_03",
    date: "2025. 10. 12 오전 9시 10분",
    description: "premium_mute_01의 온도가 30도로 경고했습니다.",
  },
  {
    id: 2,
    level: "danger",
    type: "env",
    metricType: "온도",
    icon: Home,
    title: "뮤트스케어_03",
    date: "2025. 10. 12 오전 8시 10분",
    description: "premium_mute_01의 온도가 30도로 경고했습니다.",
  },
  {
    id: 3,
    level: "warning",
    type: "pet_action",
    metricType: "행동",
    icon: Paw,
    title: "뮤트스케어_03",
    date: "2025. 10. 12 오전 8시 10분",
    description: "뮤트스케어_03에 입주한 컴퓨터가 주변을 배움기만 합니다.",
  },
  {
    id: 4,
    level: "danger",
    type: "pet_action",
    metricType: "행동",
    icon: Paw,
    title: "뮤트스케어_03",
    date: "2025. 10. 12 오전 8시 10분",
    description: "뮤트스케어_03에 입주한 컴퓨터가 주변을 배움기만 합니다.",
  },
  {
    id: 4,
    level: "danger",
    type: "pet_action",
    metricType: "행동",
    icon: Paw,
    title: "뮤트스케어_03",
    date: "2025. 10. 12 오전 8시 10분",
    description: "뮤트스케어_03에 입주한 컴퓨터가 주변을 배움기만 합니다.",
  },
  {
    id: 5,
    level: "danger",
    type: "env",
    metricType: "소음",
    icon: Home,
    title: "뮤트스케어_05",
    date: "2025. 10. 12 오전 10시 30분",
    description: "premium_mute_01의 소음이 120dB로 경고했습니다.",
  },
];

// 하우스 임실 현황 데이터
const house_enter_Data = [
  { name: "소형 하우스", total: 15, enter: 0, percentage: 0 },
  { name: "중형 하우스", total: 15, enter: 5, percentage: 50 },
  { name: "대형 하우스", total: 15, enter: 10, percentage: 80 },
  { name: "커스텀 하우스", total: 15, enter: 2, percentage: 13 },
];

const house_type_options = [
  { label: "프리미엄", value: "PREMIUM" },
  { label: "스퀘어", value: "SQUARE" },
];

// 차트 컴포넌트
const StatusChart = ({ title }: { title: string }) => {
  const Icon = (() => {
    switch (title) {
      case "온도 상태":
        return (
          <div
            className={`w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0`}
          >
            <Temperature width={20} height={20} className="w-5 h-5 " />
          </div>
        );
      case "습도 상태":
        return (
          <div
            className={`w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0`}
          >
            <Humidity width={20} height={20} />
          </div>
        );
      case "소음 상태":
        return (
          <div
            className={`w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0`}
          >
            <Noise width={20} height={20} />
          </div>
        );
      case "공기질 상태":
        return (
          <div
            className={`w-10 h-10 rounded-lg bg-brand-100 flex items-center justify-center flex-shrink-0`}
          >
            <AirQuality width={20} height={20} />
          </div>
        );
    }
  })();

  return (
    <Card className="bg-white border-0 shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <Text variant={"label"} className="text-gray-700 text-center">
            {title}
          </Text>
          {Icon}
        </div>

        <div className="relative h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="40%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                startAngle={90}
                endAngle={450}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Legend
                verticalAlign="middle"
                align="right"
                layout="vertical"
                iconType="circle"
                iconSize={8}
                formatter={(value, entry) => (
                  <span className="text-xs text-gray-600">
                    {value} : {entry?.payload?.value}
                  </span>
                )}
                wrapperStyle={{
                  paddingLeft: "20px",
                  right: "0px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

// 메인 대시보드 컴포넌트
const DashboardPage = () => {
  const [selectHouseType, setSelectHouseType] = useState("PREMIUM");

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-6">
        {/* 상태 차트 그리드 */}
        <div className="grid grid-cols-4 gap-6 my-4">
          <StatusChart title="온도 상태" />
          <StatusChart title="습도 상태" />
          <StatusChart title="공기질 상태" />
          <StatusChart title="소음 상태" />
        </div>

        <div className="flex items-center justify-between gap-6 mt-4">
          <div className="flex flex-1 items-center justify-start mb-4 cursor-pointer">
            <Text variant={"label"} className="text-gray-700 text-center">
              하우스 관리
            </Text>
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </div>
          <div className="flex flex-1 items-center text-left mb-4 cursor-pointer">
            <Text variant={"label"} className="text-gray-700">
              알림 목록
            </Text>
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </div>
        </div>

        {/* 하단 레이아웃: 좌측 패널과 알림 */}
        <div className="flex gap-6 h-1/2">
          {/* 왼쪽 패널 */}
          <div className="w-1/2 space-y-6">
            {/* 활성화 현황 */}
            <div className="w-1/2">
              <Card className="bg-white border-0 shadow-sm ">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Text
                      variant={"label"}
                      className="text-gray-700 text-center"
                    >
                      활성화 현황
                    </Text>
                    <div
                      className={`w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0`}
                    >
                      <Home className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="relative h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={chartData}
                          cx="40%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          startAngle={90}
                          endAngle={450}
                          dataKey="value"
                        >
                          {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Legend
                          verticalAlign="middle"
                          align="right"
                          layout="vertical"
                          iconType="circle"
                          iconSize={8}
                          formatter={(value, entry) => (
                            <span className="text-xs text-gray-600">
                              {value} : {entry?.payload?.value}
                            </span>
                          )}
                          wrapperStyle={{
                            paddingLeft: "20px",
                            right: "0px",
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 하우스 입실 현황 */}
            <div className="my-4">
              <Card className="bg-white border-0 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-6 gap-2">
                    <div
                      className={
                        "flex flex-1 flex-col items-start justify-center"
                      }
                    >
                      <Text
                        variant={"label"}
                        className="text-gray-700 text-left"
                      >
                        하우스 입실 현황
                      </Text>
                      <Text variant={"secondary"} className={"text-xs"}>
                        활성화된 하우스만 표시됩니다.
                      </Text>
                    </div>
                    <Select
                      className={"flex-1"}
                      value={selectHouseType}
                      onValueChange={setSelectHouseType}
                      options={house_type_options}
                    />
                  </div>
                  <div className="space-y-4 w-full">
                    {house_enter_Data.map((house, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <Text variant={"label"} className="text-gray-700">
                            {house.name}
                          </Text>
                          <Text className="text-gray-900 font-semibold">
                            사용중인 하우스 : {house.enter}대
                          </Text>
                        </div>
                        <div className="relative">
                          <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-500 rounded-full transition-all duration-300"
                              style={{
                                width: `${(house.enter / house.total) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                        <div className="text-right">
                          <Text className={"text-xs"}>
                            입실 현황 : {house.enter} / {house.total}
                          </Text>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* 오른쪽 알림 패널 */}
          <div className="w-1/2">
            <Card className="bg-white border-0 shadow-sm h-full">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <Text variant={"label"} className="text-gray-700 text-center">
                    최근 알림
                  </Text>
                </div>

                <div className="space-y-4 overflow-auto">
                  {notifications.map((notification) => {
                    const Icon = notification.icon;
                    //TODO tailwindcss의 값이 적용이 안되는 부분이 있어 config 수정 필요 (25.05.15)
                    const bgColor =
                      notification.level === "danger"
                        ? "border-red-100"
                        : "border-yellow-100";
                    const borderColor =
                      notification.level === "danger"
                        ? "border-red-100"
                        : "border-yellow-200";
                    const iconBgColor =
                      notification.level === "danger"
                        ? "bg-red-100"
                        : "bg-yellow-500";
                    const iconBorderColor =
                      notification.level === "danger"
                        ? "border-red-100"
                        : "border-yellow-100";
                    const iconColor =
                      notification.level === "danger"
                        ? "text-red-500"
                        : "text-yellow-500";

                    return (
                      <div
                        key={notification.id}
                        className={`rounded-xl p-4 ${bgColor} border shadow-sm`}
                      >
                        <div className="flex gap-4">
                          <div
                            className={`w-10 h-10 rounded-lg ${iconBgColor} flex items-center justify-center flex-shrink-0`}
                          >
                            <Icon className={`w-6 h-6 ${iconColor}`} />
                          </div>
                          <div className="flex-1 space-y-3">
                            <div className="flex items-center justify-between">
                              <Text
                                variant={"secondary"}
                                className="font-bold  text-lg"
                              >
                                {notification.title}
                              </Text>
                              <Text className="text-gray-500 text-sm mt-1">
                                {notification.date}
                              </Text>
                            </div>
                            <div className="space-y-1 text-left">
                              {notification.description && (
                                <Text
                                  variant={"secondary"}
                                  className="font-semibold"
                                >
                                  {notification.description}
                                </Text>
                              )}
                            </div>
                            <div className={"flex items-center "}>
                              {notification.level && (
                                <div className="flex items-center justify-between gap-2">
                                  <Badge
                                    status={
                                      notification.level === "danger"
                                        ? "error"
                                        : "warning"
                                    }
                                  >
                                    {notification.level === "danger"
                                      ? "위험"
                                      : "경고"}
                                  </Badge>
                                  <Text
                                    variant={"secondary"}
                                    className={"font-semibold"}
                                  >
                                    {notification.type === "env"
                                      ? `환경 • ${notification.metricType}`
                                      : `반려동물 • ${notification.metricType}`}
                                  </Text>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
