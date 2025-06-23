import { Badge, Button, Drawer, Text } from "@repo/ui";
import { METRIC_ENUM } from "@repo/api";
import { ReactNode, useCallback, useState } from "react";
import TEMPERATURE_MOCKDATA from "@/constants/TEMPERATURE_MOCKDATA.ts";
import { AlertData } from "@/pages/(customer)/user/alert/components/CustomerAlertItem.tsx";
import EscalationAlertItem from "@/components/feature/alert/EscalationAlertItem.tsx";
import { CHART_COLOR } from "@/@types/chart.ts";
import formatTimestamp from "@/utils/formatTimestamp.ts";
import ChartCard from "@/components/feature/chart/ChartCard.tsx";

interface MetricDrawerProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  type: METRIC_ENUM;
}

// 지표 컴포넌트
const MetricInfo = () => (
  <div className="flex items-center gap-4">
    <div className="flex flex-col items-start justify-start text-center mb-4">
      <Text variant={"label"} style={{ fontSize: "32px" }}>
        24°C
      </Text>
      <div className="flex items-center justify-center gap-2 mb-2">
        <Badge status="success">정상</Badge>
      </div>
      <Text variant={"secondary"} className="text-sm mb-1" bold>
        적정범위 : 18°C ~ 26°C
      </Text>
      <div className="text-xs text-gray-400">마지막 업데이트 : 2분전</div>
    </div>
    <div className="flex flex-col flex-1 bg-blue-50 rounded-lg p-4 mb-4">
      <div className="text-left mb-3">
        <Text className="text-blue-600 text-sm" bold>
          사용중 통계
        </Text>
      </div>
      <div className="flex  justify-around items-center text-center">
        <div className={"flex-1"}>
          <div>
            <Text className="text-blue-600 text-xs mb-1">최소</Text>
          </div>
          <div>
            <Text className="text-gray-800 text-xs font-semibold">16°C</Text>
          </div>
        </div>
        <div className={"flex-1"}>
          <div>
            <Text className="text-blue-600 text-xs mb-1">최대</Text>
          </div>
          <div>
            <Text className="text-gray-800 text-xs font-semibold">29°C</Text>
          </div>
        </div>
        <div className={"flex-1"}>
          <div>
            <Text className="text-blue-600 text-xs mb-1">평균</Text>
          </div>
          <div>
            <Text className="text-gray-800 text-xs font-semibold">26°C</Text>
          </div>
        </div>
      </div>
    </div>
  </div>
);

interface AlertListProps {
  alerts: AlertData[];
  expandedAlerts: Set<number>;
  onToggleAlert: (alertId: number) => void;
}

// 알림 목록 컴포넌트
const AlertList = ({
  alerts,
  expandedAlerts,
  onToggleAlert,
}: AlertListProps) => {
  return (
    <div className="flex flex-col h-full overflow-auto">
      <div className="flex items-center justify-between mb-3 flex-shrink-0">
        <Text className="text-mdtext-gray-800" bold>
          알림 목록
        </Text>
      </div>

      <div className="flex-1 overflow-y-auto" style={{ maxHeight: "280px" }}>
        {alerts.length > 0 ? (
          <>
            {alerts.map((alert) => (
              <EscalationAlertItem
                key={alert.id}
                alert={alert}
                isExpanded={expandedAlerts.has(alert.id)}
                onToggle={() => onToggleAlert(alert.id)}
              />
            ))}
          </>
        ) : (
          <div className="text-center py-8">
            <Text className="text-sm text-gray-400">알림이 없습니다</Text>
          </div>
        )}
      </div>
    </div>
  );
};

const CustomerMetricDrawer = ({
  open,
  onClose,
  type,
  title,
}: MetricDrawerProps) => {
  const [expandedAlerts, setExpandedAlerts] = useState<Set<number>>(new Set());

  // 샘플 알림 데이터
  const alertData: AlertData[] = [
    {
      id: 1, // 알림 id값
      message: "온도 상한 위험 초과", // 알림 title
      currentStatus: "발생", // 현재 알림 단계(발생, 조치, 완료)
      isRead: false, // 읽음 상태
      stages: [
        // 알림 단계별 상세 내용
        {
          status: "발생", // 알림 단계
          time: "방금 · 12:30", // 알림 발생 시간
          // 알림 메세지
          description:
            "온도 센서가 위험 수준(30°C)을 초과했습니다. 즉시 확인이 필요합니다.",
          completed: true, // 해당 단계 발생 여부
        },
        {
          status: "조치",
          time: "",
          description: "온도 조절 시스템 점검 및 조치 예정",
          completed: false,
        },
        {
          status: "완료",
          time: "",
          description: "온도가 정상 범위로 복구됨",
          completed: false,
        },
      ],
    },
    {
      id: 2,
      message: "온도 상한 위험 초과",
      currentStatus: "조치",
      isRead: true,
      stages: [
        {
          status: "발생",
          time: "11:30",
          description: "온도 센서가 위험 수준(31°C)을 초과했습니다.",
          completed: true,
        },
        {
          status: "조치",
          time: "12:00",
          description:
            "기술팀이 현장에 출동하여 온도 조절 시스템을 점검 중입니다.",
          completed: true,
        },
        {
          status: "완료",
          time: "",
          description: "온도가 정상 범위로 복구됨",
          completed: false,
        },
      ],
    },
    {
      id: 3,
      message: "온도 상한 위험 초과",
      currentStatus: "완료",
      isRead: false,
      stages: [
        {
          status: "발생",
          time: "2시간 전 · 10:30",
          description: "온도 센서가 위험 수준(29°C)을 초과했습니다.",
          completed: true,
        },
        {
          status: "조치",
          time: "1시간 전 · 11:30",
          description: "냉각 시스템을 재시작하여 온도 조절을 시작했습니다.",
          completed: true,
        },
        {
          status: "완료",
          time: "30분 전 · 12:00",
          description: "온도가 정상 범위(24°C)로 복구되었습니다.",
          completed: true,
        },
      ],
    },
    {
      id: 4,
      message: "습도 하한 위험 초과",
      currentStatus: "발생",
      isRead: false,
      stages: [
        {
          status: "발생",
          time: "방금 · 12:35",
          description:
            "습도가 적정 수준(30%) 이하로 떨어졌습니다. 현재 습도: 25%",
          completed: true,
        },
        {
          status: "조치",
          time: "",
          description: "가습기 시스템 점검 및 작동 예정",
          completed: false,
        },
        {
          status: "완료",
          time: "",
          description: "습도가 정상 범위로 복구됨",
          completed: false,
        },
      ],
    },
  ];

  const toggleAlert = (alertId: number) => {
    setExpandedAlerts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(alertId)) {
        newSet.delete(alertId);
      } else {
        newSet.add(alertId);
      }
      return newSet;
    });
  };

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

  const transformDataForChart = useCallback(
    (rawData: (string | number)[][]) => {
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
    },
    [],
  );

  return (
    <Drawer
      open={open}
      onOpenChange={handleClose}
      style={{ maxHeight: "95vh" }}
    >
      <div className="flex flex-col h-full overflow-hidden">
        <div className="px-2 flex-shrink-0">
          {/* Handle bar */}
          <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-4"></div>

          {/* Title */}
          <div className="text-center mb-6">
            <Text variant={"label"}>{title}</Text>
          </div>

          {/* Current Temperature */}
          <MetricInfo />

          {/* Chart */}
          {/*<MetricChart envType={METRIC_ENUM.DUST} nodeId={11} />*/}
          <ChartCard
            id={type}
            title={getEnvNameToType(type)}
            chartColor={getChartColors(type)}
            isLoading={false}
            error={{
              isError: false,
              message: "-",
            }}
            filterData={transformDataForChart(
              TEMPERATURE_MOCKDATA.data.data.result[0].values,
            )}
          />
        </div>

        {/* Alert List Card - 확장 가능한 영역 */}
        <div className="flex-1 px-2 my-4">
          <AlertList
            alerts={alertData}
            expandedAlerts={expandedAlerts}
            onToggleAlert={toggleAlert}
          />
        </div>

        {/* 하단 버튼 - 항상 고정 */}
        <div className="flex gap-2 flex-shrink-0">
          <Button size="lg" className="flex-1" onClick={handleClose}>
            완료
          </Button>
        </div>
      </div>
    </Drawer>
  );
};

export default CustomerMetricDrawer;
