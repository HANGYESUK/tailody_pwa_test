import * as React from "react";
import { useMemo, useState } from "react";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { Button, Card, CardContent, Modal, Text, toastMessage } from "@repo/ui";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate";
import { useNavigate, useSearchParams } from "react-router-dom";
import ImageCard from "@/components/common/ImageCard.tsx";
import { ArrowRight } from "lucide-react";
import { useToggle } from "react-use";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import PetListDrawer from "@/pages/(user)/house-manage/detail/PetListDrawer.tsx";
import deleteNode from "@/api/nodes/deleteNode.ts";
import getNodeDetail from "@/api/nodes/getNodeDetail.ts";
import PetCard from "@/pages/(user)/pet-manage/components/PetCard.tsx";
import { METRIC_ENUM } from "@/@types/metric.ts";

const sectionClass =
  "self-stretch w-full py-2 bg-white rounded-xl flex flex-col gap-4 mb-6";

const HouseDetail = () => {
  const navigate = useNavigate();
  const [isDeleteHouseModalOpen, setIsDeleteHouseModalOpen] = useState(false);

  // useQueryClient 인스턴스 추가
  const queryClient = useQueryClient();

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

  const { data: nodeDetailResponse, refetch } = useQuery({
    queryKey: ["getNodeDetail", nodeId],
    queryFn: () => getNodeDetail({ pathParams: { nodeId } }),
    enabled: !!nodeId,
  });

  const nodeDetail = useMemo(() => {
    return nodeDetailResponse?.data;
  }, [nodeDetailResponse]);

  // nodeDelete 뮤테이션 설정 및 onSuccess에서 nodeList 쿼리 무효화 로직 추가
  const { mutateAsync: nodeDelete, isPending: isNodeDelPending } = useMutation({
    mutationFn: deleteNode,
    onSuccess: () => {
      // 삭제 성공 시 nodeList 쿼리 무효화
      queryClient.invalidateQueries({ queryKey: ["getNodeList"] });

      // 삭제 성공 메시지 표시
      toastMessage({
        message: "하우스가 삭제되었습니다.",
        type: "success",
      });

      // 삭제 완료 후 하우스 목록 페이지로 이동
      navigate("/houses-manage", { replace: true });
    },
    onError: (error) => {
      console.log("error", error);
      toastMessage({
        message: "하우스 삭제 중 오류가 발생했습니다.",
        type: "error",
      });
    },
    onSettled: () => {},
  });

  if (!nodeId) {
    toastMessage({
      message: "잘못된 접근 입니다. 다시 시도해 주세요.",
      type: "error",
    });
    navigate(-1);
  }

  const selectedPets = useMemo(() => {
    return nodeDetail?.house?.residents
      ? nodeDetail?.house?.residents.length > 0
        ? nodeDetail?.house.residents.map((item) => item.id)
        : []
      : [];
  }, [nodeDetail?.house?.residents]);

  const parsedMetricName = (metricType: METRIC_ENUM) => {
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

  // 하우스 삭제 처리 함수
  const handleDeleteHouse = async () => {
    try {
      await nodeDelete({ pathParams: { nodeId } });
    } catch (error) {
      console.error("하우스 삭제 오류:", error);
    }
  };

  if (isDeleteHouseModalOpen) {
    return (
      <ConfirmModal
        open={isDeleteHouseModalOpen}
        onClose={() => setIsDeleteHouseModalOpen(false)}
        title={"정말 삭제하시겠습니까?"}
        onClickConfirm={handleDeleteHouse}
        isLoading={isNodeDelPending}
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
                image={"/images/muteSquare.jpg"}
                title={nodeDetail?.house.displayName || "-"}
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
                {nodeDetail?.house.residents?.length &&
                nodeDetail?.house.residents?.length > 0 ? (
                  nodeDetail?.house.residents?.map((item) => {
                    return (
                      <PetCard
                        image={item.profileImageUrl}
                        gender={item.gender}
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
              <div className="text-lg font-bold">환경 데이터</div>
              <div className="flex flex-col gap-3">
                {nodeDetail?.sensors.map((item) => {
                  return (
                    <SensorControl
                      key={item.id}
                      title={parsedMetricName(item.metricType)}
                      metricType={item.metricType}
                      houseId={1}
                      onClick={() =>
                        navigate(
                          `/env-chart?nodeId=${nodeId}&metricType=${item.metricType}`,
                        )
                      }
                    />
                  );
                })}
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
        houseId={`${nodeDetail?.house.id}`}
        selectedPetIds={selectedPets}
        onSuccess={() => refetch()}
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
  isLoading?: boolean;
}

const ConfirmModal = ({
  open,
  title,
  onClose,
  onClickConfirm,
  isLoading = false,
}: ConfirmModalProps) => {
  return (
    <Modal
      open={open}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      primaryButton={
        <Button
          className="flex-1"
          onClick={onClickConfirm}
          disabled={isLoading} // 로딩 중에는 버튼 비활성화
        >
          {isLoading ? "삭제 중..." : "확인"}
        </Button>
      }
      secondaryButton={
        <Button
          variant="outline"
          className="flex-1"
          onClick={onClose}
          disabled={isLoading} // 로딩 중에는 버튼 비활성화
        >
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
