import {
  AirQuality,
  Button,
  Card,
  CustomTabs,
  Humidity,
  LoadingComponent,
  Noise,
  TabItem,
  Temperature,
  Text,
  User,
} from "@repo/ui";
import * as React from "react";
import { ReactNode, useEffect, useState } from "react";
import { Bell, ChevronRight } from "lucide-react";
import useHeader from "@/hook/useHeader.ts";
import PetCard from "@/components/common/card/PetCard.tsx";
import {
  GENDER_ENUM,
  getMyInfo,
  getNodeCustomerUsing,
  getNodeCustomerUsingDetail,
  getNodeSpecificData,
  getPetDetail,
  METRIC_ENUM,
} from "@repo/api";
import { useNavigate } from "react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import CustomerMetricDrawer from "@/pages/(customer)/user/home/components/metric/CustomerMetricDrawer.tsx";
import CustomerHomeStreamingSection from "@/pages/(customer)/user/home/components/StreamSection.tsx";
import convertStringToDate from "@/utils/convertStringToDate.ts";
import { calculateDuration } from "@/utils/calculateDuration.ts";

interface MetricCardProps {
  metricType: METRIC_ENUM;
  nodeId?: number;
  Icon: ReactNode;
  isError: boolean;
  onClickCard?: () => void;
}

const MetricCard = ({
  metricType,
  nodeId,
  Icon,
  isError,
  onClickCard,
}: MetricCardProps) => {
  const { data: nodeSpecificData, isLoading: isNodeSpecifiDataLoading } =
    useQuery({
      queryKey: ["nodeSpecificData", metricType, nodeId],
      refetchInterval: 30000, // 30초마다 업데이트
      queryFn: () =>
        getNodeSpecificData({
          pathParams: { nodeId: nodeId || -1, metricType },
        }),
      enabled: !!metricType && !!nodeId,
    });

  const getUnitByMetricType = (value?: number, metricType?: METRIC_ENUM) => {
    if (!value) return "-";

    const fixValue = value.toFixed(1);

    switch (metricType) {
      case METRIC_ENUM.TEMPERATURE:
        return `${fixValue}°C`;
      case METRIC_ENUM.HUMIDITY:
        return `${fixValue}%`;
      case METRIC_ENUM.NOISE:
        return `${fixValue}dB`;
      case METRIC_ENUM.DUST:
        return `${fixValue}μg/m³`;
      default:
        return "-";
    }
  };

  return (
    <div
      className="flex items-center justify-between p-3 bg-gray-100 rounded-lg border-0 shadow-md"
      onClick={onClickCard}
    >
      <div className="flex items-center gap-2">
        <div>{Icon}</div>
        <Text className="text-sm text-muted-foreground">
          {getUnitByMetricType(nodeSpecificData?.data?.value, metricType) ||
            "-"}
        </Text>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2">
          <div
            className={`p-1 rounded-lg ${!nodeSpecificData?.success ? "bg-danger-500" : "bg-success-500"}`}
          />
          <ChevronRight
            width={20}
            height={20}
            className={"text-muted-foreground"}
          />
        </div>
      </div>
    </div>
  );
};

interface DeviceViewProps {
  streamingUrl?: string;
  houseName?: string;
  isLoading: boolean;
  children?: ReactNode;
}

const DeviceView = ({
  streamingUrl,
  houseName,
  isLoading,
  children,
}: DeviceViewProps) => {
  const navigate = useNavigate();

  if (isLoading) {
    return <LoadingComponent />;
  }

  return (
    <div className="space-y-6">
      {streamingUrl ? (
        <Card className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-foreground">
              {houseName}
            </h3>
          </div>

          {/* 이미지 */}
          <CustomerHomeStreamingSection
            isLoading={isLoading}
            streamUrl={streamingUrl}
          />

          {/* 센서 데이터 */}
          <div className="grid grid-cols-2 gap-4">{children}</div>
          <div className="py-2">
            <Button
              variant="light"
              size={"sm"}
              onClick={() => navigate("/customer/chat")}
            >
              문의하기
            </Button>
          </div>
        </Card>
      ) : (
        <Card className="p-6">
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-foreground text-base mb-8">
              매장에서 이용 절차를 진행해주세요.
            </p>
            <div className="w-full flex flex-col items-center gap-2">
              <Button
                variant="outline"
                size={"sm"}
                onClick={() => navigate("/customer/for-use")}
              >
                이용 신청하기
              </Button>
              <Button
                variant="light"
                size={"sm"}
                onClick={() => navigate("/customer/chat")}
              >
                문의하기
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

interface PetsViewProps {
  petId?: string;
}

const PetsView = ({ petId }: PetsViewProps) => {
  const navigate = useNavigate();

  const {
    data: petDetail,
    isLoading: petDetailLoading,
    refetch: petDetailRefetch,
  } = useQuery({
    queryKey: ["getPetDetail", petId],
    queryFn: () => getPetDetail({ pathParams: { petId: petId } }),
    enabled: !!petId,
  });

  if (!!petId && petDetailLoading) {
    return <LoadingComponent />;
  }

  return (
    <div
      className="space-y-4 rounded-lg overflow-hidden"
      style={{
        boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.25)",
      }}
    >
      <Card className="p-4">
        {petDetail ? (
          <>
            <div className="text-md text-left font-bold text-foreground mb-4">
              반려동물 정보
            </div>

            {/* 반려동물 카드 */}
            <PetCard
              name={petDetail?.data?.name || "-"}
              race={petDetail?.data?.breed.name || "-"}
              gender={petDetail?.data?.gender || GENDER_ENUM.UNKNOWN}
              image={petDetail?.data?.profileImageUrl}
              id={petDetail?.data?.id || "-"}
              buttonTitle={"관리로 이동"}
              onClickBtn={() => navigate("/customer/pets-manage")}
            />

            {/*TODO 추후 반려동물 지표 추가 되었을때 작업 예정 25.07.23*/}
            {/* 센서 정보 */}
            {/*<div className="grid grid-cols-2 gap-4 mt-4">*/}
            {/*  <MetricCard*/}
            {/*    title={"행동상태"}*/}
            {/*    Icon={<DogAction className="w-4 h-4 text-muted-foreground" />}*/}
            {/*  />*/}
            {/*  <MetricCard*/}
            {/*    title={"행동상태"}*/}
            {/*    Icon={<Laugh className="w-4 h-4 text-muted-foreground" />}*/}
            {/*  />*/}
            {/*</div>*/}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-foreground text-base mb-8">
              매장에서 이용 절차를 진행해주세요.
            </p>
            <Button
              variant="outline"
              size={"sm"}
              onClick={() => navigate("/customer/pets-manage")}
            >
              반려동물 관리만 하기
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};

interface UserViewProps {
  joinedAt?: string;
  usingTime?: string;
}

const UsageView = ({ joinedAt, usingTime }: UserViewProps) => {
  const {
    data: myInfo,
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["getMyInfo"],
    queryFn: getMyInfo,
  });

  const navigate = useNavigate();

  return (
    <div
      className="space-y-4 rounded-lg overflow-hidden"
      style={{
        boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.25)",
      }}
    >
      <Card className="p-4">
        <div className="text-md text-left font-bold text-foreground mb-4">
          이용 정보
        </div>

        <div className="flex-1 px-4 pb-2 min-h-0 overflow-y-auto">
          <div className="text-center">
            <div className="relative mx-auto pb-4 flex items-center justify-start gap-2 border-b border-gray-100">
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg flex-shrink-0">
                <User className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="flex-col gap-1 items-center justify-start text-left">
                <div>
                  <Text size="sm" bold className="mb-4">
                    사용자
                  </Text>
                </div>
                <div>
                  <Text variant="secondary" size="sm">
                    {myInfo?.data?.phoneNumber
                      ? myInfo?.data?.phoneNumber
                      : "-"}
                  </Text>
                </div>
              </div>
            </div>

            <div className="my-2 px-4 text-left">
              <div className="flex-col justify-between gap-2">
                <div className="flex-col flex-1 justify-start items-center">
                  <div>
                    <Text size="sm" variant={"secondary"} bold>
                      입실시간
                    </Text>
                  </div>
                  <div>
                    <Text size="sm" bold>
                      {joinedAt ? joinedAt : "-"}
                    </Text>
                  </div>
                </div>
                <div className="flex-col justify-start rounded-lg mt-2">
                  <div>
                    <Text size="sm" className="text-blue-600 mb-1" bold>
                      이용 시간
                    </Text>
                  </div>
                  <div>
                    <Text size="xl" bold className="text-blue-700">
                      {usingTime ? usingTime : "-"}
                    </Text>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <Button
          variant="outline"
          size={"sm"}
          onClick={() => navigate("/customer/usage-info")}
        >
          사용자 관리로 이동
        </Button>
      </Card>
    </div>
  );
};

const CustomerHomePage = () => {
  const [activeTab, setActiveTab] = useState("반려동물 정보");

  const [selectMetric, setSelectMetric] = useState<METRIC_ENUM>();

  const [isMetricDrawerOpen, setIsMetricDrawerOpen] = useState(false);

  const [nodeId, setNodeId] = useState<number>();

  const { updateHeaderShow } = useHeader();

  const navigate = useNavigate();

  const {
    data: nodeList,
    refetch: nodeListRefetch,
    isLoading: isNodeListLoading,
  } = useQuery({
    queryKey: ["getNodeCustomerUsing"],
    queryFn: () => getNodeCustomerUsing(),
  });

  const {
    data: nodeDetail,
    refetch: nodeDetailRefetch,
    isLoading: isNodeDetailoading,
  } = useQuery({
    queryKey: ["getNodeCustomerUsing", nodeId],
    queryFn: () =>
      getNodeCustomerUsingDetail({
        pathParams: {
          nodeId: nodeId || -1,
        },
      }),
    enabled: !!nodeId,
  });

  const tabItems: TabItem[] = [
    {
      value: "반려동물 정보",
      label: "반려동물 정보",
      content: <PetsView petId={nodeDetail?.data?.usageInfo.pet.id} />,
    },
    {
      value: "이용 정보",
      label: "이용 정보",
      content: (
        <UsageView
          usingTime={
            nodeDetail?.data?.usageInfo.checkInTime
              ? calculateDuration(nodeDetail?.data?.usageInfo.checkInTime)
              : "-"
          }
          joinedAt={
            nodeDetail?.data?.usageInfo.checkInTime
              ? convertStringToDate(nodeDetail?.data?.usageInfo.checkInTime)
              : "-"
          }
        />
      ),
    },
  ];

  const parsedMetricTypeIcon = (metricType: METRIC_ENUM) => {
    switch (metricType) {
      case METRIC_ENUM.TEMPERATURE:
        return <Temperature width={16} height={16} />;
      case METRIC_ENUM.HUMIDITY:
        return <Humidity width={16} height={16} />;
      case METRIC_ENUM.NOISE:
        return <Noise width={16} height={16} />;
      case METRIC_ENUM.DUST:
        return <AirQuality width={16} height={16} />;
    }
  };

  useEffect(() => {
    if (nodeList?.data && nodeList.data[0] && nodeList.data[0].id) {
      setNodeId(nodeList.data[0].id);
    }
  }, [nodeList]);

  useEffect(() => {
    updateHeaderShow(false);
  }, [updateHeaderShow]);

  if (isNodeListLoading || isNodeDetailoading) {
    <LoadingComponent fullScreen={true} />;
  }

  return (
    <div className="bg-background">
      {/* 헤더 */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-2">
          <img
            src="/images/logo_small.png"
            alt="logo"
            className="w-[110px] h-[60px] object-contain"
          />
        </div>
        <Bell
          className="w-6 h-6 text-muted-foreground"
          onClick={() => navigate("/customer/alert")}
        />
      </div>

      {/* 메인 컨텐츠 */}
      <div className="space-y-6">
        <DeviceView
          streamingUrl={nodeDetail?.data?.streamingUrl}
          houseName={nodeDetail?.data?.house.displayName}
          isLoading={isNodeListLoading}
        >
          {nodeDetail?.data?.sensors.map((metric) => {
            return (
              <MetricCard
                metricType={metric.metricType}
                nodeId={nodeId}
                Icon={parsedMetricTypeIcon(metric.metricType)}
                onClickCard={() => {
                  setIsMetricDrawerOpen(true);
                  setSelectMetric(metric.metricType);
                }}
                isError={metric.connected}
              />
            );
          })}
        </DeviceView>

        <div className="mt-2">
          {/* 탭 메뉴 */}
          <CustomTabs
            items={tabItems}
            activeTab={activeTab}
            onChange={setActiveTab}
            backgroundColor={"white"}
            size={"lg"}
          />
        </div>
      </div>

      {/*TODO 드롭모달 로딩 개선(아래에서만 로딩이 나오고 있음 -> 전체화면으로 변경) 25.07.23*/}
      {nodeDetail?.data?.usageInfo &&
        isMetricDrawerOpen &&
        selectMetric &&
        !!nodeId && (
          <CustomerMetricDrawer
            nodeId={nodeId}
            initStartDate={nodeDetail?.data?.usageInfo.checkInTime}
            metricType={selectMetric}
            open={isMetricDrawerOpen}
            onClose={() => {
              setIsMetricDrawerOpen(false);
            }}
            type={selectMetric}
            title={"지표"}
          />
        )}
    </div>
  );
};

export default CustomerHomePage;
