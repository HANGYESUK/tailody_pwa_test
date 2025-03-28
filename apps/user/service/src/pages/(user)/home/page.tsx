import {
  AirQuality,
  Button,
  Card,
  CardContent,
  Humidity,
  Noise,
  Temperature,
  Text,
  toastMessage,
} from "@repo/ui";
import useHeaderUpdate from "@/hook/useHeaderUpdate.ts";
import { Link, useNavigate } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import getNodeList from "@/api/nodes/getNodeList.ts";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./swiper-custom.css";
import getNodeSpecificData from "@/api/nodes/getNodeSpecificData.ts";
import { BellIcon, RefreshCw } from "lucide-react";
import ImageCard from "@/components/common/ImageCard.tsx";
import * as React from "react";
import { useEffect, useState } from "react";
import CardContainer from "@/components/common/CardContainer.tsx";
import InfoRow from "@/components/common/InfoRow.tsx";
import postRecentMetricData, {
  COMMAND_ENUM,
} from "@/api/nodes/postRecentMetricData.ts";
import { METRIC_ENUM } from "@/api/metrics/getMetricsQuery.ts";

const HomePage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [recentMetricSuccess, setRecentMetricSuccess] = useState(false);
  const [recentMetricUpdated, setRecentMetricUpdated] = useState(false);

  const [tempartureData, setTempartureData] = useState<number>();
  const [humidityData, setHumidityData] = useState<number>();
  const [dustData, setDustData] = useState<number>();
  const [noiseData, setNoiseData] = useState<number>();

  const { data: nodeList, isLoading } = useQuery({
    queryKey: ["nodeList"],
    queryFn: getNodeList,
  });

  useHeaderUpdate({
    showBack: false,
    isLogo: true,
    rightButton: (
      <BellIcon width={20} height={20} onClick={() => navigate("/alert")} />
    ),
    handleBack: () => navigate(-1),
  });

  const { mutateAsync: getRecentMetricData } = useMutation({
    mutationFn: ({
      nodeId,
      command,
    }: {
      nodeId: string;
      command: COMMAND_ENUM;
    }) => postRecentMetricData({ nodeId, command }),
    onSuccess: (data) => {
      // 성공적으로 데이터를 가져왔을 때 상태 업데이트
      setRecentMetricSuccess(true);

      if (data.data) {
        toastMessage({
          message: "데이터를 최신화 했습니다.",
          type: "success",
        });

        // 받아온 데이터 처리
        if (data?.data) {
          const metricData = data.data;
          // 온도 데이터 업데이트
          if (metricData.temperature !== undefined) {
            setTempartureData(metricData.temperature.value);
          }

          // 습도 데이터 업데이트
          if (metricData.humidity !== undefined) {
            setHumidityData(metricData.humidity.value);
          }

          // 미세먼지 데이터 업데이트
          if (metricData.dust !== undefined) {
            setDustData(metricData.dust.value);
          }

          // 소음 데이터 업데이트
          if (metricData.noise !== undefined) {
            setNoiseData(metricData.noise.value);
          }

          setRecentMetricUpdated(true);
        }
      } else {
        toastMessage({
          message: "데이터 최신화에 실패했습니다.",
          type: "error",
        });
      }
    },
    onError: () => {
      // 오류 발생 시 상태 업데이트
      setRecentMetricSuccess(false);
      setRecentMetricUpdated(false);
    },
  });

  const updateEnvs = (metricType: METRIC_ENUM, data: number) => {
    switch (metricType) {
      case METRIC_ENUM.TEMPERATURE:
        setTempartureData(data);
        return;
      case METRIC_ENUM.HUMIDITY:
        setHumidityData(data);
        return;
      case METRIC_ENUM.NOISE:
        setNoiseData(data);
        return;
      case METRIC_ENUM.DUST:
        setDustData(data);
        return;
    }
  };

  const parsedValue = (metricType: METRIC_ENUM) => {
    switch (metricType) {
      case METRIC_ENUM.TEMPERATURE:
        return tempartureData;
      case METRIC_ENUM.HUMIDITY:
        return humidityData;
      case METRIC_ENUM.NOISE:
        return noiseData;
      case METRIC_ENUM.DUST:
        return dustData;
    }
  };

  // 환경 데이터 새로고침 함수
  const refreshEnvironmentData = async () => {
    if (refreshing || !nodeList?.data?.length) return;

    setRefreshing(true);
    setRecentMetricSuccess(false);
    setRecentMetricUpdated(false);

    try {
      // 현재 활성화된 노드 ID 가져오기
      const currentNodeId = nodeList.data[activeIndex].id;

      // getRecentMetricData 호출하여 현재 노드의 데이터만 업데이트
      await getRecentMetricData({
        nodeId: currentNodeId.toString(),
        command: COMMAND_ENUM.CURRENT_METRICS,
      });

      // 최소 시각적 피드백을 위한 타이머 - refreshing 상태 제어
      setTimeout(() => {
        setRefreshing(false);
      }, 1000);

      // 이 시점에서 recentMetricSuccess와 recentMetricUpdated는 이미 설정됨
      // EnvCard 컴포넌트에서 이 값을 기반으로 3초 타이머를 시작할 것임
    } catch (error) {
      console.error("환경 데이터 새로고침 중 오류 발생:", error);
      setRefreshing(false);
      setRecentMetricSuccess(false);
      setRecentMetricUpdated(false);

      // 오류 발생 시 fallback으로 노드별 쿼리 무효화
      const node = nodeList?.data[activeIndex];
      if (node) {
        for (const sensor of node.sensors) {
          await queryClient.invalidateQueries({
            queryKey: ["nodeSpecificData", sensor.metricType, node.id],
          });
        }
      }
    }
  };

  // 슬라이드 변경 시 recentMetric 상태 초기화
  useEffect(() => {
    setRecentMetricSuccess(false);
    setRecentMetricUpdated(false);
  }, [activeIndex]);

  if (!isLoading && nodeList?.data?.length === 0) {
    return (
      <div className="h-full flex flex-col justify-center items-center">
        <Button
          onClick={() => {
            const token = localStorage.getItem("token");

            if (token) {
              //@ts-ignore
              window?.ReactNativeWebView?.postMessage(
                JSON.stringify({
                  type: "IOT_CONNECTION",
                  data: {
                    message: `token=${token}`,
                    timestamp: new Date().toISOString(),
                  },
                }),
              );
            }
          }}
        >
          하우스 등록하기
        </Button>
      </div>
    );
  }

  return (
    <div className="root-container">
      <Swiper
        modules={[Pagination]}
        pagination={{
          clickable: true,
          bulletClass: "swiper-pagination-bullet",
          bulletActiveClass: "swiper-pagination-bullet-active",
        }}
        slidesPerView={1}
        spaceBetween={0}
        initialSlide={0}
        centeredSlides={true}
        touchReleaseOnEdges={true}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
      >
        {nodeList?.data?.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="slide-content">
              <div>
                <Text
                  variant={"label"}
                  size={"2xl"}
                  className={"mb-4 text-wrap"}
                >
                  {`${item.house.displayName ? item.house.displayName : "하우스"}`}
                </Text>
                <CardContainer isLoading={isLoading}>
                  <div className="flex h-[156px] items-center justify-start gap-2">
                    {/* 이미지 섹션 */}
                    <ImageCard
                      image={
                        "https://shop-phinf.pstatic.net/20240208_218/17073198750473FU7z_JPEG/108455770760680883_1702835757.jpg?type=m510"
                      }
                      title={item.house.displayName}
                    />

                    {/* 정보 섹션 */}
                    <div className="flex grow flex-col justify-center gap-2">
                      <InfoRow
                        label={"하우스 타입"}
                        value={item.house.productType}
                      />

                      <InfoRow
                        label="하우스 사이즈"
                        value={item.house.productSize}
                      />

                      <Link to={`/houses-manage/detail?id=${item.id}`}>
                        <Button variant={"outline"} size={"sm"}>
                          상세보기
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContainer>
              </div>
              <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <Text
                    variant={"label"}
                    size={"2xl"}
                    className={"text-wrap flex-1"}
                  >
                    {"환경 데이터"}
                  </Text>
                  {/* 새로고침 버튼 추가 */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={refreshEnvironmentData}
                    disabled={refreshing}
                    className="w-3.5 p-2"
                  >
                    <RefreshCw
                      className={`w-5 h-5 text-gray-600 ${refreshing ? "animate-spin" : ""}`}
                    />
                  </Button>
                </div>
                <div className="w-full max-w-full grid grid-cols-2 gap-4 box-border mb-4 overflow-hidden">
                  {[...item.sensors]
                    .sort((a, b) => {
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
                    })
                    .map((sensor) => (
                      <EnvCard
                        key={sensor.id}
                        id={item.id}
                        status={sensor.connected ? "success" : "error"}
                        metricType={sensor.metricType as METRIC_ENUM}
                        onUpdateMetricData={updateEnvs}
                        envData={parsedValue(sensor.metricType as METRIC_ENUM)}
                        isLoading={isLoading || (refreshing && !isLoading)}
                        recentMetricSuccess={recentMetricSuccess}
                        recentMetricUpdated={recentMetricUpdated}
                      />
                    ))}
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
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
  id: number;
  status: "success" | "error";
  metricType: METRIC_ENUM;
  onUpdateMetricData: (metricType: METRIC_ENUM, data: number) => void;
  envData?: number;
  isLoading: boolean;
  recentMetricSuccess: boolean;
  recentMetricUpdated: boolean;
}

// EnvCard 컴포넌트 수정 부분
const EnvCard = ({
  id,
  metricType,
  onUpdateMetricData,
  envData,
  isLoading,
  recentMetricSuccess,
  recentMetricUpdated,
}: EnvCardProps) => {
  // recentMetricData의 결과와 관계없이 항상 쿼리 활성화
  // 타이머를 통해 최근 갱신 여부 관리
  const [recentRefresh, setRecentRefresh] = useState(false);

  useEffect(() => {
    // recentMetricSuccess가 true가 되면(데이터 갱신 성공하면)
    if (recentMetricSuccess && recentMetricUpdated) {
      setRecentRefresh(true);

      // 3초 후에 다시 정기적인 쿼리를 활성화
      const timer = setTimeout(() => {
        setRecentRefresh(false);
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [recentMetricSuccess, recentMetricUpdated]);

  // TODO metricType이 sensorId로 변경될 예정 25.03.11
  const {
    data: nodeSpecificData,
    isLoading: isNodeSpecifiDataLoading,
    isSuccess: isNodeSpecifiDataSuccess,
  } = useQuery({
    queryKey: ["nodeSpecificData", metricType, id],
    refetchInterval: 30000,
    queryFn: () => getNodeSpecificData({ nodeId: id, metricType }),
    enabled: !isLoading && !recentRefresh, // 로딩 중이 아니고 최근 갱신이 아닐 때만 쿼리 활성화
  });

  useEffect(() => {
    if (nodeSpecificData?.data) {
      onUpdateMetricData(metricType, nodeSpecificData?.data?.value);
    }
  }, [isNodeSpecifiDataSuccess]);

  const navigate = useNavigate();

  // 메트릭 타입에 따라 라벨 변경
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

  // 메트릭 타입에 따라 값 변경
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

  const isSuccess = recentMetricSuccess || (nodeSpecificData?.success ?? false);

  return (
    <Card
      className="env-card"
      status={isSuccess ? "success" : "error"}
      isLoading={isNodeSpecifiDataLoading}
      onClick={() =>
        navigate(`/env-chart?nodeId=${id}&metricType=${metricType}`)
      }
    >
      <CardContent className="p-3">
        <div className="flex items-center justify-between gap-2">
          {parsedMetricTypeIcon(metricType)}
          <div className="flex items-center gap-2">
            <Text className="text-sm text-neutral-600 text-wrap">
              {getMetricLabel()}
            </Text>
            <Text
              variant="secondary"
              size="xs"
              className="font-semibold text-wrap"
            >
              {isSuccess ? getMetricValue(envData) : "에러발생"}
            </Text>
          </div>
          <div>
            <div
              className={`p-1 rounded-lg ${isSuccess ? "bg-success-600" : "bg-danger-600"}`}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HomePage;
