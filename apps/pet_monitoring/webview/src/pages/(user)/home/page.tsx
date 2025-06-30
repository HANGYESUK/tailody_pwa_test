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
import postRecentMetricData from "@/api/nodes/postRecentMetricData.ts";
import { METRIC_ENUM } from "@/@types/metric.ts";
import { COMMAND_ENUM } from "@/@types/nodes.ts";

type NodeDataType = {
  nodeId: number;
  envData: Record<
    METRIC_ENUM,
    {
      value: number;
      error: boolean;
    }
  >;
};

const HomePage = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);

  // 센서 데이터 및 에러 상태 관리
  const [nodeData, setNodeData] = useState<NodeDataType>({
    nodeId: -1,
    envData: {
      [METRIC_ENUM.TEMPERATURE]: {
        value: 0,
        error: false,
      },
      [METRIC_ENUM.HUMIDITY]: {
        value: 0,
        error: false,
      },
      [METRIC_ENUM.NOISE]: {
        value: 0,
        error: false,
      },
      [METRIC_ENUM.DUST]: {
        value: 0,
        error: false,
      },
    },
  });

  // getNodeSpecificData 자동 갱신 활성화 상태
  const [enableNodeSpecificDataRefresh, setEnableNodeSpecificDataRefresh] =
    useState<boolean>(true);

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

  // nodeList가 로드되면 첫 번째 노드의 ID를 활성화된 노드로 설정
  useEffect(() => {
    if (nodeList && nodeList.data && nodeList?.data?.length > 0) {
      const firstNodeId = nodeList.data[0].id;
      setNodeData((prev) => {
        return { ...prev, nodeId: firstNodeId };
      });
    }
  }, [nodeList?.data]);

  const updateNodeData = ({
    metricType,
    isError,
    value,
  }: {
    metricType: METRIC_ENUM;
    isError: boolean;
    value?: number;
  }) => {
    setNodeData((prev) => {
      return {
        ...prev,
        envData: {
          ...prev.envData,
          [metricType]: {
            value,
            error: isError,
          },
        },
      };
    });
  };

  const { mutateAsync: getRecentMetricData, isPending: isRefreshPending } =
    useMutation({
      onSuccess: (data) => {
        // 받아온 데이터 처리
        if (data?.data) {
          const metricData = data.data;
          let hasErrors = false;

          // 온도 데이터 업데이트
          if (metricData.temperature !== undefined) {
            if (
              metricData.temperature.value !== null &&
              metricData.temperature.value !== undefined
            ) {
              updateNodeData({
                metricType: METRIC_ENUM.TEMPERATURE,
                isError: false,
                value: metricData.temperature.value,
              });
            } else {
              // 값이 없으면 에러 상태로 설정
              updateNodeData({
                metricType: METRIC_ENUM.TEMPERATURE,
                isError: true,
              });
              hasErrors = true;
            }
          }

          // 습도 데이터 업데이트
          if (metricData.humidity !== undefined) {
            if (
              metricData.humidity.value !== null &&
              metricData.humidity.value !== undefined
            ) {
              updateNodeData({
                metricType: METRIC_ENUM.HUMIDITY,
                isError: false,
                value: metricData.humidity.value,
              });
            } else {
              // 값이 없으면 에러 상태로 설정
              updateNodeData({
                metricType: METRIC_ENUM.HUMIDITY,
                isError: true,
              });
              hasErrors = true;
            }
          }

          // 미세먼지 데이터 업데이트
          if (metricData.dust !== undefined) {
            if (
              metricData.dust.value !== null &&
              metricData.dust.value !== undefined
            ) {
              updateNodeData({
                metricType: METRIC_ENUM.DUST,
                isError: false,
                value: metricData.dust.value,
              });
            } else {
              // 값이 없으면 에러 상태로 설정
              updateNodeData({
                metricType: METRIC_ENUM.DUST,
                isError: true,
              });
              hasErrors = true;
            }
          }

          // 소음 데이터 업데이트
          if (metricData.noise !== undefined) {
            if (
              metricData.noise.value !== null &&
              metricData.noise.value !== undefined
            ) {
              updateNodeData({
                metricType: METRIC_ENUM.NOISE,
                isError: false,
                value: metricData.noise.value,
              });
            } else {
              // 값이 없으면 에러 상태로 설정
              updateNodeData({
                metricType: METRIC_ENUM.NOISE,
                isError: true,
              });
              hasErrors = true;
            }
          }
          toastMessage({
            message: hasErrors
              ? "일부 센서 데이터 업데이트에 실패했습니다."
              : "데이터를 최신화 했습니다.",
            type: hasErrors ? "warning" : "success",
          });
        } else {
          // 응답은 성공했지만 데이터가 없는 경우
          handleDataError();
        }
      },
      mutationFn: ({
        nodeId,
        command,
      }: {
        nodeId: string;
        command: COMMAND_ENUM;
      }) => postRecentMetricData({ pathParams: { nodeId, command } }),
      onError: (error) => {
        // 오류 발생 시 처리
        handleDataError();
      },
    });

  // 데이터 에러 처리를 위한 함수
  const handleDataError = () => {
    Object.values(METRIC_ENUM).forEach((metricType) => {
      updateNodeData({
        metricType: metricType,
        isError: true,
      });
    });

    // getNodeSpecificData 자동 갱신 비활성화
    setEnableNodeSpecificDataRefresh(false);

    toastMessage({
      message: "데이터 최신화에 실패했습니다.",
      type: "error",
    });
  };

  const parsedValue = (metricType: METRIC_ENUM) => {
    return nodeData.envData[metricType].value;
  };

  // 환경 데이터 새로고침 함수 (사용자 요청 시)
  const refreshEnvironmentData = async () => {
    if (refreshing || !nodeList?.data?.length || !nodeData.nodeId) return;

    setRefreshing(true);

    try {
      // 현재 활성화된 모든 getNodeSpecificData 쿼리를 일시 중지하기 위해
      // 관련 쿼리를 모두 취소
      if (nodeData.nodeId) {
        Object.values(METRIC_ENUM).forEach((metricType) => {
          queryClient.cancelQueries({
            queryKey: ["nodeSpecificData", metricType, nodeData.nodeId],
          });
        });
      }

      // getRecentMetricData 호출하여 현재 노드의 데이터만 업데이트
      await getRecentMetricData({
        nodeId: nodeData.nodeId.toString(),
        command: COMMAND_ENUM.CURRENT_METRICS,
      });

      // 최소 시각적 피드백을 위한 타이머 - refreshing 상태 제어
      setTimeout(() => {
        setRefreshing(false);
      }, 1000);
    } catch (error) {
      setRefreshing(false);
      handleDataError();
    }
  };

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
        allowSlideNext={!isRefreshPending}
        allowSlidePrev={!isRefreshPending}
        onTouchEnd={() => {
          if (isRefreshPending) {
            toastMessage({
              message: `데이터 최신화 중에는 \n스와이프를 사용할 수 없습니다.`,
              type: "error",
            });
          }
        }}
        onSlideChange={(swiper) => {
          // 스와이프 되면 자동갱신 초기화
          setEnableNodeSpecificDataRefresh(true);
          const newIndex = swiper.activeIndex;

          if (nodeList?.data?.[newIndex]) {
            const newNodeId = nodeList.data[newIndex].id;
            setNodeData((prev) => {
              return {
                ...prev,
                nodeId: newNodeId,
                envData: {
                  [METRIC_ENUM.TEMPERATURE]: {
                    value: 0,
                    error: false,
                  },
                  [METRIC_ENUM.HUMIDITY]: {
                    value: 0,
                    error: false,
                  },
                  [METRIC_ENUM.NOISE]: {
                    value: 0,
                    error: false,
                  },
                  [METRIC_ENUM.DUST]: {
                    value: 0,
                    error: false,
                  },
                },
              };
            });
          }
        }}
      >
        {isRefreshPending && (
          <div
            className="absolute inset-0 z-10 bg-transparent"
            onTouchStart={(e) => {
              // 터치 시작 시 사용자에게 알림
              e.preventDefault();
              toastMessage({
                message: "데이터를 가져오는 중입니다. 잠시만 기다려주세요.",
                type: "error",
              });
            }}
          />
        )}
        {nodeList?.data?.map((item) => (
          // 첫 번째 슬라이드 또는 이미 렌더링된 노드만 렌더링
          <SwiperSlide key={item.id}>
            {({ isActive }) => (
              <div className="slide-content">
                {/* 이 슬라이드가 활성화된 상태이거나 이미 렌더링된 경우에만 내용 표시 */}
                {isActive && item.id === nodeData.nodeId && (
                  <>
                    <div>
                      <Text
                        variant={"label"}
                        size={"2xl"}
                        className={"mb-4 text-wrap"}
                      >
                        하우스
                        {/*{`${item.house.displayName ? item.house.displayName : "하우스"}`}*/}
                      </Text>
                      <CardContainer isLoading={isLoading}>
                        {item.house && (
                          <div className="flex h-[156px] items-center justify-start gap-2">
                            {/* 이미지 섹션 */}
                            <ImageCard
                              image={"/images/muteSquare.jpg"}
                              // title={`${item.house.displayName ? item.house.displayName : "하우스"}`}
                              title={"하우스"}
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
                        )}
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
                              nodeId={nodeData.nodeId}
                              status={
                                nodeData.envData[
                                  sensor.metricType as METRIC_ENUM
                                ].error
                                  ? "error"
                                  : sensor.connected
                                    ? "success"
                                    : "error"
                              }
                              metricType={sensor.metricType as METRIC_ENUM}
                              onUpdateMetricData={updateNodeData}
                              envData={
                                isActive
                                  ? parsedValue(
                                      sensor.metricType as METRIC_ENUM,
                                    )
                                  : undefined
                              }
                              isLoading={
                                isLoading || (refreshing && !isLoading)
                              }
                              isActive={isActive} // 활성화된 슬라이드인지 여부 전달
                              hasError={
                                nodeData.envData[
                                  sensor.metricType as METRIC_ENUM
                                ].error
                              }
                              enableNodeSpecificDataRefresh={
                                enableNodeSpecificDataRefresh
                              }
                            />
                          ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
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
  nodeId: number;
  status: "success" | "error";
  metricType: METRIC_ENUM;
  onUpdateMetricData: ({
    metricType,
    isError,
    value,
  }: {
    metricType: METRIC_ENUM;
    isError: boolean;
    value?: number;
  }) => void;
  envData?: number;
  isLoading: boolean;
  isActive?: boolean; // 활성화된 슬라이드인지 여부
  hasError?: boolean; // 센서 에러 상태
  enableNodeSpecificDataRefresh?: boolean; // getNodeSpecificData 자동 갱신 활성화 여부
}

// EnvCard 컴포넌트 수정 부분
const EnvCard = ({
  nodeId,
  metricType,
  onUpdateMetricData,
  envData,
  isLoading,
  isActive = false,
  hasError = false,
  enableNodeSpecificDataRefresh,
}: EnvCardProps) => {
  // 쿼리 - 센서 에러 상태가 아니고 활성화된 슬라이드일 때만, 그리고 getNodeSpecificData 갱신이 활성화된 경우에만 활성화
  const {
    data: nodeSpecificData,
    isLoading: isNodeSpecifiDataLoading,
    isSuccess: isNodeSpecifiDataSuccess,
  } = useQuery({
    queryKey: ["nodeSpecificData", metricType, nodeId],
    refetchInterval: 30000, // 30초마다 업데이트
    queryFn: () =>
      getNodeSpecificData({ pathParams: { nodeId: nodeId, metricType } }),
    enabled: !isLoading && isActive && enableNodeSpecificDataRefresh,
  });

  useEffect(() => {
    // 활성화된 슬라이드일 때만 데이터 업데이트
    if (nodeSpecificData?.data && isNodeSpecifiDataSuccess) {
      onUpdateMetricData({
        metricType,
        isError: false,
        value: nodeSpecificData?.data?.value,
      });
    } else {
      onUpdateMetricData({ metricType, isError: true });
    }
  }, [nodeSpecificData]);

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

  // 센서 상태 계산 - 에러 상태인 경우 항상 에러
  const isSuccess =
    !hasError && (isActive || (nodeSpecificData?.success ?? false));

  return (
    <Card
      className="env-card"
      status={isSuccess ? "success" : "error"}
      isLoading={
        isNodeSpecifiDataLoading &&
        isActive &&
        !hasError &&
        enableNodeSpecificDataRefresh
      } // 활성화된 슬라이드이고 에러가 없고 갱신이 활성화된 경우에만 로딩 표시
      onClick={() =>
        navigate(`/env-chart?nodeId=${nodeId}&metricType=${metricType}`)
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
              {isSuccess ? getMetricValue(envData) : "센서 에러"}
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
