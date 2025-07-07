import {
  Button,
  Card,
  CustomTabs,
  DogAction,
  TabItem,
  Text,
  User,
} from "@repo/ui";
import * as React from "react";
import { ReactNode, useEffect, useState } from "react";
import {
  Bell,
  ChevronRight,
  Droplets,
  Laugh,
  Thermometer,
  VolumeX,
  Wind,
} from "lucide-react";
import useHeader from "@/hook/useHeader.ts";
import PetCard from "@/components/common/PetCard.tsx";
import {
  BREED_ENUM,
  GENDER_ENUM,
  getMyInfo,
  HOUSE_STATUS_ENUM,
  METRIC_ENUM,
} from "@repo/api";
import { useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import CustomerMetricDrawer from "@/pages/(customer)/user/home/components/CustomerMetricDrawer.tsx";

interface MetricCardProps {
  title: string;
  Icon: ReactNode;
  status?: HOUSE_STATUS_ENUM;
  onClickCard?: () => void;
}

const MetricCard = ({ title, Icon, status, onClickCard }: MetricCardProps) => {
  return (
    <div
      className="flex items-center justify-between p-3 rounded-lg border-0"
      style={{
        backgroundColor: "rgba(218, 218, 218, 0.25)",
        boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.25)",
      }}
      onClick={onClickCard}
    >
      <div className="flex items-center gap-2">
        <div>{Icon}</div>
        <Text className="text-sm text-muted-foreground">{title}</Text>
      </div>
      <div className="flex items-center gap-2">
        <div>
          <div
            className={`p-1 rounded-lg ${status === HOUSE_STATUS_ENUM.NORMAL ? "bg-success-500" : "bg-danger-500"}`}
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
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
  data: boolean;
  onClickDevice: (selectMetricType: METRIC_ENUM) => void;
}

const DeviceView = ({ data, onClickDevice }: DeviceViewProps) => {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {data ? (
        <Card className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-foreground">
              프리미엄 하우스 3호(HGS_0905)
            </h3>
          </div>

          {/* 이미지 */}
          <div className="w-full h-48 bg-muted rounded-lg mb-4 overflow-hidden">
            <img
              src="/api/placeholder/300/200"
              alt="반려동물"
              className="w-full h-full object-cover"
            />
          </div>

          {/* 센서 데이터 */}
          <div className="grid grid-cols-2 gap-4">
            <MetricCard
              title={"24°C"}
              Icon={<Thermometer className="w-4 h-4 text-muted-foreground" />}
              onClickCard={() => onClickDevice(METRIC_ENUM.TEMPERATURE)}
            />

            <MetricCard
              title={"55%"}
              Icon={<Droplets className="w-4 h-4 text-muted-foreground" />}
              onClickCard={() => onClickDevice(METRIC_ENUM.HUMIDITY)}
            />

            <MetricCard
              title={"140dB"}
              Icon={<VolumeX className="w-4 h-4 text-muted-foreground" />}
              onClickCard={() => onClickDevice(METRIC_ENUM.NOISE)}
            />

            <MetricCard
              title={"70um"}
              Icon={<Wind className="w-4 h-4 text-muted-foreground" />}
              onClickCard={() => onClickDevice(METRIC_ENUM.DUST)}
            />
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

const PetsView = () => {
  const [data, setData] = useState(false);
  const navigate = useNavigate();
  return (
    <div
      className="space-y-4 rounded-lg overflow-hidden"
      style={{
        boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.25)",
      }}
    >
      <Card className="p-4">
        {data ? (
          <>
            <div className="text-md text-left font-bold text-foreground mb-4">
              반려동물 정보
            </div>

            {/* 반려동물 카드 */}
            <PetCard
              name={"댕댕이"}
              race={BREED_ENUM.DOG}
              gender={GENDER_ENUM.MALE}
              id={"123"}
              buttonTitle={"상세보기"}
              onClickBtn={() => null}
            />

            {/* 센서 정보 */}
            <div className="grid grid-cols-2 gap-4 mt-4">
              <MetricCard
                title={"행동상태"}
                Icon={<DogAction className="w-4 h-4 text-muted-foreground" />}
              />
              <MetricCard
                title={"행동상태"}
                Icon={<Laugh className="w-4 h-4 text-muted-foreground" />}
              />
            </div>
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

const UsageView = () => {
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
                      -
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
                      -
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

const tabItems: TabItem[] = [
  { value: "반려동물 정보", label: "반려동물 정보", content: <PetsView /> },
  { value: "이용 정보", label: "이용 정보", content: <UsageView /> },
];

const CustomerHomePage = () => {
  const [activeTab, setActiveTab] = useState("반려동물 정보");

  const [selectMetric, setSelectMetric] = useState<METRIC_ENUM>();

  const [isMetricDrawerOpen, setIsMetricDrawerOpen] = useState(false);

  const { updateHeaderShow } = useHeader();

  const navigate = useNavigate();

  useEffect(() => {
    updateHeaderShow(false);
  }, [updateHeaderShow]);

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
          data={false}
          onClickDevice={(selctMetricType: METRIC_ENUM) => {
            setIsMetricDrawerOpen(true);
            setSelectMetric(selctMetricType);
          }}
        />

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
      {isMetricDrawerOpen && selectMetric && (
        <CustomerMetricDrawer
          open={isMetricDrawerOpen}
          onClose={() => setIsMetricDrawerOpen(false)}
          type={selectMetric}
          title={"지표"}
        />
      )}
    </div>
  );
};

export default CustomerHomePage;
