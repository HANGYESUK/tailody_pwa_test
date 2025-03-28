import * as React from "react";
import { useEffect, useState } from "react";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import {
  Button,
  Card,
  CardContent,
  Input,
  LoadingComponent,
  Modal,
  Text,
} from "@repo/ui";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import getMyInfo from "@/api/auth/getMyInfo.ts";
import patchModifiedMyInfo from "@/api/auth/patchModifiedMyInfo.ts";

const sectionClass = "self-stretch w-full py-2 flex flex-col gap-2 mb-4";

const UserSettingPage = () => {
  const navigate = useNavigate();
  const [isEditNameModalOpen, setIsEditNameModalOpen] = useState(false);
  const [name, setName] = useState("");

  // 헤더 설정
  useHeaderUpdate({
    title: "사용자 정보",
    showBack: true,
    handleBack: () => {
      console.log("뒤로가기");
      navigate("/mypage", { replace: true });
    },
  });

  // 하단 네비게이션 표시 안함
  useBottomNavUpdate({ isShow: false });

  const {
    data: myInfo,
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["getMyInfo"],
    queryFn: getMyInfo,
  });

  const { mutateAsync: modifiedMyinfo, isPending: isModifiPending } =
    useMutation({
      mutationFn: patchModifiedMyInfo,
      onSuccess: () => {
        refetch();
      },
    });

  // 회원탈퇴 처리 핸들러
  const handleWithdrawal = () => {
    // 여기에 회원탈퇴 로직 구현
    // 확인 모달 등을 표시할 수 있음
    console.log("회원탈퇴 처리");
  };

  // 메뉴 클릭 핸들러
  const handleMenuClick = (path: string) => {
    navigate(path);
  };

  // 이름 수정 모달을 열 때
  const openEditNameModal = () => {
    setIsEditNameModalOpen(true);
  };

  // 이름 저장 핸들러
  const handleSaveName = async () => {
    if (name.trim()) {
      setIsEditNameModalOpen(false);
      await modifiedMyinfo({
        name,
      });

      // API 호출이 필요하다면 여기에 구현
    }
  };

  useEffect(() => {
    if (myInfo?.success && myInfo?.data?.name) {
      setName(myInfo?.data?.name);
    }
  }, [myInfo]);

  return (
    <article className="flex h-full flex-col">
      {isModifiPending && <LoadingComponent fullScreen={true} />}
      <div className="flex-1 overflow-y-auto">
        <div className="py-6">
          <div className="flex flex-col items-start justify-start gap-6">
            {/* 기본정보 섹션 */}
            <section className={sectionClass}>
              <Text className="text-lg font-bold mb-2">기본정보</Text>
              <div className="flex flex-col gap-2">
                <InfoCard
                  title="이름"
                  value={myInfo?.data?.name || "-"}
                  hasArrow={true}
                  onClick={openEditNameModal}
                  isLoading={isLoading}
                />
                <InfoCard
                  title="이메일"
                  value={myInfo?.data?.email || "-"}
                  hasArrow={false}
                  isLoading={isLoading}
                />
                <InfoCard
                  title="비밀번호 재설정"
                  value=""
                  hasArrow={true}
                  onClick={() =>
                    handleMenuClick("/mypage/user-setting/confirm-password")
                  }
                  isLoading={isLoading}
                />
                <Button
                  variant="outline"
                  className="w-full mt-2 border-red-500 text-red-500 rounded-xl py-3"
                  onClick={() =>
                    navigate("/mypage/user-setting/delete-account")
                  }
                  isLoading={isLoading}
                >
                  회원탈퇴
                </Button>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* 이름 수정 모달 */}
      <Modal
        open={isEditNameModalOpen}
        onOpenChange={setIsEditNameModalOpen}
        primaryButton={
          <Button className="flex-1" onClick={handleSaveName}>
            저장
          </Button>
        }
        secondaryButton={
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setIsEditNameModalOpen(false)}
          >
            취소
          </Button>
        }
      >
        <div className="w-full">
          <Text variant="label" className="font-bold mb-4 block text-left">
            이름 수정
          </Text>
          <div className="mb-4">
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="이름을 입력하세요"
              className="w-full p-3"
            />
          </div>
        </div>
      </Modal>
    </article>
  );
};

// 정보 카드 컴포넌트
interface InfoCardProps {
  title: string;
  value: string;
  hasArrow?: boolean;
  onClick?: () => void;
  isLoading: boolean;
}

const InfoCard = ({
  title,
  value,
  hasArrow = false,
  onClick,
  isLoading,
}: InfoCardProps) => {
  return (
    <Card
      className={`w-full border border-neutral-100 rounded-xl overflow-hidden ${onClick ? "cursor-pointer" : ""}`}
      onClick={onClick}
      isLoading={isLoading}
    >
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <Text className="text-base text-neutral-800">{title}</Text>
          <div className="flex items-center gap-2">
            {value && (
              <Text className="text-base text-neutral-500">{value}</Text>
            )}
            {hasArrow && <ChevronRight className="h-5 w-5 text-neutral-400" />}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default UserSettingPage;
