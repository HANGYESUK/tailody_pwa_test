import * as React from "react";
import { useState } from "react";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import {
  Button,
  Card,
  CardContent,
  Input,
  Modal,
  Text,
  toastMessage,
  Toggle,
} from "@repo/ui";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate";
import { useNavigate, useSearchParams } from "react-router-dom";
import ImageCard from "@/components/common/ImageCard.tsx";
import { ArrowRight } from "lucide-react";
import { useToggle } from "react-use";
import { useMutation, useQuery } from "@tanstack/react-query";
import PetListDrawer from "@/pages/(user)/house-manage/detail/PetListDrawer.tsx";
import deleteNode from "@/api/nodes/deleteNode.ts";
import getNodeDetail from "@/api/nodes/getNodeDetail.ts";
import PetCard from "@/pages/(user)/pet-manage/components/PetCard.tsx";
import { METRIC_ENUM } from "@/api/metrics/getMetricsQuery.ts";

const sectionClass =
  "self-stretch w-full py-2 bg-white rounded-xl flex flex-col gap-4 mb-6";

const HouseDetail = () => {
  const navigate = useNavigate();
  const [isDeleteHouseModalOpen, setIsDeleteHouseModalOpen] = useState(false);

  useHeaderUpdate({
    title: "상세정보",
    showBack: true,
    handleBack: () => navigate(-1),
  });

  useBottomNavUpdate({ isShow: false });

  // Drawer 상태
  const [isDrawerOpen, setIsDrawerOpen] = useToggle(false);

  const [searchParams] = useSearchParams();

  // id 파라미터 추출
  const nodeId = searchParams.get("id") || ""; // id 파라미터가 없으면 null 반환

  const { data: nodeDetail } = useQuery({
    queryKey: ["getNodeDetail", nodeId],
    queryFn: () => getNodeDetail(nodeId),
    enabled: !!nodeId,
  });

  const { mutateAsync: nodeDelete } = useMutation({
    mutationFn: deleteNode,
  });

  // 제어 토글 상태
  const [controlToggles, setControlToggles] = useState({
    [METRIC_ENUM.TEMPERATURE]: false,
    [METRIC_ENUM.HUMIDITY]: false,
    [METRIC_ENUM.NOISE]: false,
    [METRIC_ENUM.DUST]: false,
  });

  // 임계치 설정 모달 상태
  const [thresholdModal, setThresholdModal] = useState<{
    isOpen: boolean;
    title: string;
    metricType: METRIC_ENUM | null;
  }>({
    isOpen: false,
    title: "",
    metricType: null,
  });

  // 임계치 값 상태
  const [thresholds, setThresholds] = useState({
    [METRIC_ENUM.TEMPERATURE]: { min: 18, max: 26 },
    [METRIC_ENUM.HUMIDITY]: { min: 40, max: 60 },
    [METRIC_ENUM.NOISE]: { min: 0, max: 60 },
    [METRIC_ENUM.DUST]: { min: 0, max: 50 },
  });

  const handleControlToggle = (metricType: METRIC_ENUM) => {
    toastMessage({
      message: "현재 개발중 입니다.",
    });
    // setControlToggles((prev) => ({
    //   ...prev,
    //   [metricType]: !prev[metricType],
    // }));
  };

  // 임계치 모달 열기 핸들러
  const openThresholdModal = (title: string, metricType: METRIC_ENUM) => {
    setThresholdModal({
      isOpen: true,
      title,
      metricType,
    });
  };

  // 임계치 모달 닫기 핸들러
  const closeThresholdModal = () => {
    setThresholdModal({
      isOpen: false,
      title: "",
      metricType: null,
    });
  };

  // 임계치 값 변경 핸들러
  const handleThresholdChange = (
    metricType: METRIC_ENUM,
    type: "min" | "max",
    value: number,
  ) => {
    setThresholds((prev) => ({
      ...prev,
      [metricType]: {
        ...prev[metricType],
        [type]: value,
      },
    }));
  };

  // 선택된 반려동물 처리 함수
  const handlePetSubmit = (selectedPets: string[]) => {
    console.log("Selected pets:", selectedPets);
    // 여기에 선택된 반려동물을 처리하는 로직 추가
    // 예: 서버에 저장, 상태 업데이트 등
  };

  if (!nodeId) {
    toastMessage({
      message: "잘못된 접근 입니다. 다시 시도해 주세요.",
      type: "error",
    });
    navigate(-1);
  }

  if (isDeleteHouseModalOpen) {
    return (
      <ConfirmModal
        open={isDeleteHouseModalOpen}
        onClose={() => setIsDeleteHouseModalOpen(false)}
        title={"정말 삭제하시겠습니까?"}
        onClickConfirm={async () => {
          await nodeDelete(`${nodeId}`);
          navigate("/houses-manage", { replace: true });
        }}
      />
    );
  }

  return (
    <article className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto mb-6">
        <div className="pb-10 pt-4">
          <div className="flex flex-col items-start justify-start gap-3">
            {/* 이미지 섹션 */}
            <section className="h-[343px] w-full overflow-hidden rounded-xl border border-[#e7e7e7] bg-[#f6f6f6]">
              <ImageCard
                imageClassName="w-full"
                image={"/images/pomeranian.png"}
                title={nodeDetail?.data?.house.displayName || "-"}
              />
            </section>

            {/* 보고서 섹션 */}
            <section className={sectionClass}>
              <div className="text-lg font-bold">보고서 확인하기</div>
              <div className="flex flex-col gap-3">
                <Button size={"sm"} onClick={() => navigate("/report")}>
                  이동
                </Button>
              </div>
            </section>

            {/* 입주동물 섹션 */}
            <section className={sectionClass}>
              <div className="text-lg font-bold">입주 동물</div>
              <div className="flex flex-col gap-3">
                {nodeDetail?.data?.house.residents?.length &&
                nodeDetail?.data?.house.residents?.length > 0 ? (
                  nodeDetail?.data?.house.residents?.map((item) => {
                    return (
                      <PetCard
                        gender={"성별"}
                        name={item.name}
                        key={item.name}
                        race={item.breed.name}
                        id={item.id}
                      />
                    );
                  })
                ) : (
                  <Card>
                    <CardContent className="text-center py-10 h-[200px] flex items-center justify-center overflow-hidden">
                      <div>입주동물이 없습니다.</div>
                    </CardContent>
                  </Card>
                )}
                <Button onClick={setIsDrawerOpen}>수정</Button>
              </div>
            </section>

            {/* 환경센서 섹션 */}
            <section className={sectionClass}>
              <div className="text-lg font-bold">임계치 설정</div>
              <div className="flex flex-col gap-3">
                <SensorControl
                  title="온도"
                  metricType={METRIC_ENUM.TEMPERATURE}
                  houseId={1}
                  onClick={
                    () =>
                      navigate(
                        `/env-chart?nodeId=${nodeId}&metricType=${METRIC_ENUM.TEMPERATURE}`,
                      )
                    // openThresholdModal(
                    //   "온도 임계치 설정",
                    //   METRIC_ENUM.TEMPERATURE,
                    // )
                  }
                />
                <SensorControl
                  title="습도"
                  metricType={METRIC_ENUM.HUMIDITY}
                  houseId={1}
                  onClick={
                    () =>
                      navigate(
                        `/env-chart?nodeId=${nodeId}&metricType=${METRIC_ENUM.HUMIDITY}`,
                      )
                    // openThresholdModal("습도 임계치 설정", METRIC_ENUM.HUMIDITY)
                  }
                />
                <SensorControl
                  title="소음"
                  metricType={METRIC_ENUM.NOISE}
                  houseId={1}
                  onClick={
                    () =>
                      navigate(
                        `/env-chart?nodeId=${nodeId}&metricType=${METRIC_ENUM.NOISE}`,
                      )
                    // openThresholdModal("소음 임계치 설정", METRIC_ENUM.NOISE)
                  }
                />
                <SensorControl
                  title="미세먼지"
                  metricType={METRIC_ENUM.DUST}
                  houseId={1}
                  onClick={
                    () =>
                      navigate(
                        `/env-chart?nodeId=${nodeId}&metricType=${METRIC_ENUM.DUST}`,
                      )
                    // openThresholdModal("미세먼지 임계치 설정", METRIC_ENUM.DUST)
                  }
                />
              </div>
            </section>

            {/* 제어 섹션 */}
            <section className={sectionClass}>
              <div className="text-lg font-bold">제어</div>
              <div className="flex flex-col gap-3">
                <ControlToggle
                  title="냉 / 난방기"
                  metricType={METRIC_ENUM.TEMPERATURE}
                  isEnabled={controlToggles[METRIC_ENUM.TEMPERATURE]}
                  onToggle={() => handleControlToggle(METRIC_ENUM.TEMPERATURE)}
                />
                <ControlToggle
                  title="제습기"
                  metricType={METRIC_ENUM.HUMIDITY}
                  isEnabled={controlToggles[METRIC_ENUM.HUMIDITY]}
                  onToggle={() => handleControlToggle(METRIC_ENUM.HUMIDITY)}
                />
                <ControlToggle
                  title="문 잠금"
                  metricType={METRIC_ENUM.NOISE}
                  isEnabled={controlToggles[METRIC_ENUM.NOISE]}
                  onToggle={() => handleControlToggle(METRIC_ENUM.NOISE)}
                />
                <ControlToggle
                  title="환풍기"
                  metricType={METRIC_ENUM.DUST}
                  isEnabled={controlToggles[METRIC_ENUM.DUST]}
                  onToggle={() => handleControlToggle(METRIC_ENUM.DUST)}
                />
              </div>
            </section>
          </div>
        </div>
        <Button
          form={"findEmailForm"}
          variant={"ghost"}
          type="button"
          size={"lg"}
          className={"text-red-500"}
          onClick={() => {
            setIsDeleteHouseModalOpen(true);
          }}
        >
          하우스 삭제
        </Button>
      </div>
      {/*TODO 임계치 설정 API 변경 예정 25.03.14*/}
      {/* 임계치 설정 모달 */}
      {/*{thresholdModal.metricType && (*/}
      {/*  <ThresholdModal*/}
      {/*    open={thresholdModal.isOpen}*/}
      {/*    title={thresholdModal.title}*/}
      {/*    metricType={thresholdModal.metricType}*/}
      {/*    thresholds={thresholds[thresholdModal.metricType]}*/}
      {/*    onClose={closeThresholdModal}*/}
      {/*    onChange={handleThresholdChange}*/}
      {/*  />*/}
      {/*)}*/}
      {/* 반려동물 입주 Drawer */}
      <PetListDrawer
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        houseId={`${nodeDetail?.data?.house.id}`}
        selectedPetIds={
          nodeDetail?.data?.house?.residents
            ? nodeDetail?.data?.house?.residents.length > 0
              ? nodeDetail?.data?.house.residents.map((item) => item.id)
              : []
            : []
        }
        onSubmit={handlePetSubmit}
      />
    </article>
  );
};

// 센서 컨트롤 컴포넌트
interface SensorControlProps {
  title: string;
  metricType: METRIC_ENUM;
  houseId: number;
  onClick: () => void;
}

const SensorControl = ({ title, onClick }: SensorControlProps) => {
  return (
    <Card className="w-full cursor-pointer" onClick={onClick}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Text className="text-sm text-neutral-600">{title}</Text>
          </div>
          <ArrowRight width={20} height={20} />
        </div>
      </CardContent>
    </Card>
  );
};

// 제어 토글 컴포넌트
interface ControlToggleProps {
  title: string;
  metricType: METRIC_ENUM;
  isEnabled: boolean;
  onToggle: () => void;
}

const ControlToggle = ({
  title,
  metricType,
  isEnabled,
  onToggle,
}: ControlToggleProps) => {
  return (
    <Card className="w-full">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <Text variant={"label"}>{title}</Text>
          <Toggle checked={isEnabled} onCheckedChange={onToggle} />
        </div>
      </CardContent>
    </Card>
  );
};

interface ConfirmModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  onClickConfirm: () => void;
}

const ConfirmModal = ({
  open,
  title,
  onClose,
  onClickConfirm,
}: ConfirmModalProps) => {
  return (
    <Modal
      open={open}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      primaryButton={
        <Button className="flex-1" onClick={onClickConfirm}>
          확인
        </Button>
      }
      secondaryButton={
        <Button variant="outline" className="flex-1" onClick={onClose}>
          취소
        </Button>
      }
      footerClassName={"flex flex-col justify-center"}
    >
      <div className="w-full">
        <Text variant="label" className="font-bold mb-4 block text-left">
          {title}
        </Text>
      </div>
    </Modal>
  );
};

// 임계치 설정 모달 컴포넌트
interface ThresholdModalProps {
  open: boolean;
  title: string;
  metricType: METRIC_ENUM;
  thresholds: { min: number; max: number };
  onClose: () => void;
  onChange: (
    metricType: METRIC_ENUM,
    type: "min" | "max",
    value: number,
  ) => void;
}

const ThresholdModal = ({
  open,
  title,
  metricType,
  thresholds,
  onClose,
  onChange,
}: ThresholdModalProps) => {
  const getUnit = (type: METRIC_ENUM) => {
    switch (type) {
      case METRIC_ENUM.TEMPERATURE:
        return "°C";
      case METRIC_ENUM.HUMIDITY:
        return "%";
      case METRIC_ENUM.NOISE:
        return "dB";
      case METRIC_ENUM.DUST:
        return "μg/m³";
      default:
        return "";
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      primaryButton={
        <Button
          className="flex-1"
          onClick={() => {
            toastMessage({
              message: "현재 개발중 입니다.",
            });
          }}
        >
          확인
        </Button>
      }
      secondaryButton={
        <Button variant="outline" className="flex-1" onClick={onClose}>
          취소
        </Button>
      }
      footerClassName={"flex justify-center"}
    >
      <div className="w-full">
        <Text variant="label" className="font-bold mb-4 block text-left">
          {title}
        </Text>

        <div className="flex flex-col gap-4 mb-4">
          <div>
            <Text variant="label" className="mb-2 block text-left">
              하한선
            </Text>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={0}
                value={thresholds.min}
                onChange={(e) =>
                  onChange(metricType, "min", Number(e.target.value))
                }
                className="flex-1"
              />
              <Text>{getUnit(metricType)}</Text>
            </div>
          </div>

          <div>
            <Text variant="label" className="mb-2 block text-left">
              상한선
            </Text>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min={0}
                value={thresholds.max}
                onChange={(e) =>
                  onChange(metricType, "max", Number(e.target.value))
                }
                className="flex-1"
              />
              <Text>{getUnit(metricType)}</Text>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default HouseDetail;
