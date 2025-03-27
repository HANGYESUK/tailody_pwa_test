import * as React from "react";
import { useState } from "react";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { Button, Card, CardContent, Modal, Text, toastMessage } from "@repo/ui";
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

export default HouseDetail;
