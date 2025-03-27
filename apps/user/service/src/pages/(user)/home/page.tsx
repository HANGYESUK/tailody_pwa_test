import {
  AirQuality,
  Button,
  Card,
  CardContent,
  Humidity,
  Noise,
  Temperature,
  Text,
} from "@repo/ui";
import useHeaderUpdate from "@/hook/useHeaderUpdate.ts";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import getNodeList from "@/api/nodes/getNodeList.ts";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./swiper-custom.css";
import getNodeSpecificData from "@/api/nodes/getNodeSpecificData.ts";
import { BellIcon } from "lucide-react";
import ImageCard from "@/components/common/ImageCard.tsx";
import * as React from "react";
import CardContainer from "@/components/common/CardContainer.tsx";
import InfoRow from "@/components/common/InfoRow.tsx";

const HomePage = () => {
  const navigate = useNavigate();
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
                <Text
                  variant={"label"}
                  size={"2xl"}
                  className={"mb-4 text-wrap"}
                >
                  {"환경 데이터"}
                </Text>
                <div className="w-full max-w-full grid grid-cols-2 gap-4 box-border mb-4 overflow-hidden">
                  {[...item.sensors]
                    .sort((a, b) => {
                      const order: Record<MetricType, number> = {
                        [MetricType.TEMPERATURE]: 1,
                        [MetricType.HUMIDITY]: 2,
                        [MetricType.DUST]: 3,
                        [MetricType.NOISE]: 4,
                      };
                      return (
                        order[a.metricType as MetricType] -
                        order[b.metricType as MetricType]
                      );
                    })
                    .map((sensor) => (
                      <EnvCard
                        key={sensor.id}
                        id={item.id}
                        status={sensor.connected ? "success" : "error"}
                        metricType={sensor.metricType as MetricType}
                        isLoading={isLoading}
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

const parsedMetricTypeIcon = (metricType: MetricType) => {
  switch (metricType) {
    case MetricType.TEMPERATURE:
      return (
        <Temperature
          width={20}
          height={20}
          className="w-5 h-5 text-neutral-600"
        />
      );
    case MetricType.HUMIDITY:
      return (
        <Humidity width={20} height={20} className="w-5 h-5 text-neutral-600" />
      );
    case MetricType.NOISE:
      return (
        <Noise width={20} height={20} className="w-5 h-5 text-neutral-600" />
      );
    case MetricType.DUST:
      return (
        <AirQuality
          width={20}
          height={20}
          className="w-5 h-5 text-neutral-600"
        />
      );
  }
};

enum MetricType {
  TEMPERATURE = "TEMPERATURE",
  HUMIDITY = "HUMIDITY",
  NOISE = "NOISE",
  DUST = "DUST",
}

interface EnvCardProps {
  id: number;
  status: "success" | "error";
  metricType: MetricType;
  isLoading: boolean;
}

const EnvCard = ({ id, metricType, isLoading }: EnvCardProps) => {
  // TODO metricType이 sensorId로 변경될 예정 25.03.11
  const { data: nodeSpecificData, isLoading: isNodeSpecifiDataLoading } =
    useQuery({
      queryKey: ["nodeSpecificData", metricType, id],
      refetchInterval: 5000,
      queryFn: () => getNodeSpecificData({ nodeId: id, metricType }),
    });

  const navigate = useNavigate();

  // 메트릭 타입에 따라 라벨 변경
  const getMetricLabel = () => {
    switch (metricType) {
      case MetricType.TEMPERATURE:
        return "온도";
      case MetricType.HUMIDITY:
        return "습도";
      case MetricType.NOISE:
        return "소음";
      case MetricType.DUST:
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
        case MetricType.TEMPERATURE:
          return `${hasData ? metricData : 0}°C`;
        case MetricType.HUMIDITY:
          return `${hasData ? metricData : 0}%`;
        case MetricType.NOISE:
          return `${hasData ? metricData : 0}dB`;
        case MetricType.DUST:
          return `${hasData ? metricData : 0}μg/m³`;
        default:
          return `${hasData ? metricData : 0}`;
      }
    }
  };

  return (
    <Card
      className="env-card"
      status={nodeSpecificData?.success ? "success" : "error"}
      isLoading={isNodeSpecifiDataLoading || isLoading}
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
              {nodeSpecificData?.success
                ? getMetricValue(nodeSpecificData?.data?.value)
                : "에러발생"}
            </Text>
          </div>
          <div>
            <div
              className={`p-1 rounded-lg ${nodeSpecificData?.success ? "bg-success-600" : "bg-danger-600"}`}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default HomePage;
