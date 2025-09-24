import { useEffect, useMemo, useState } from "react";
import { Button, Text } from "@repo/ui";
import { ChevronRight } from "lucide-react";
import { mockUserInfo } from "@/pages/(customer)/user/mypage/mockData";
import useHeader from "@/hook/useHeader.ts";
import { useLocation, useNavigate } from "react-router";
import { UsageHistory, UserInfo } from "@/pages/(customer)/user/mypage/type";
import UserInfoForm from "@/pages/(customer)/user/mypage/components/UsageInfoForm.tsx";
import { useBottomNavStore } from "@/stores/useBottomNavStore.ts";
import { useQuery } from "@tanstack/react-query";
import { getPetList, PetList } from "@repo/api";

const CustomerMyPage = () => {
  const [userInfo, setUserInfo] = useState<UserInfo>(mockUserInfo);
  const [isUserInfoModalOpen, setIsUserInfoModalOpen] = useState(false);
  const [isUsageHistoryModalOpen, setIsUsageHistoryModalOpen] = useState(false);
  const [isUsageDetailModalOpen, setIsUsageDetailModalOpen] = useState(false);
  const [editField, setEditField] = useState<
    "name" | "birthDate" | "phoneNumber" | null
  >(null);
  const [selectedHistory, setSelectedHistory] = useState<UsageHistory | null>(
    null,
  );

  const {
    data: res,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["getPetList"],
    queryFn: () => getPetList({}),
  });

  const petList = useMemo(() => {
    return res?.data || [];
  }, [res]);

  const location = useLocation();

  const navigate = useNavigate();

  const { updateHeaderShow } = useHeader();

  const { showBottomNavbar } = useBottomNavStore();

  const displayPetText = (petList: PetList[]) => {
    if (petList.length === 0) {
      return "-";
    } else if (petList.length === 1) {
      return `${petList[0].name}`;
    } else if (petList.length > 1) {
      return `${petList[0].name} 외 ${petList.length - 1} 마리`;
    }
  };

  // 사용자 정보 수정 핸들러
  const handleUserInfoClick = (field: "name" | "birthDate" | "phoneNumber") => {
    setEditField(field);
    setIsUserInfoModalOpen(true);
  };

  // 사용자 정보 저장 핸들러
  const handleSaveUserInfo = (field: keyof UserInfo, value: string) => {
    setUserInfo((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // 이용내역 아이템 클릭 핸들러
  const handleUsageHistoryItemClick = (history: UsageHistory) => {
    setSelectedHistory(history);
    setIsUsageDetailModalOpen(true);
  };

  useEffect(() => {
    updateHeaderShow(false);
    if (!isUserInfoModalOpen) {
      showBottomNavbar();
    }
  }, [location, isUserInfoModalOpen]);

  return (
    <div className="h-full pt-4 text-left">
      <div className="space-y-6 flex flex-col items-start gap-8">
        {/* 사용자 정보 섹션 */}
        <div className={"w-full"}>
          <Text variant="label" className="text-lg mb-4">
            사용자 정보
          </Text>

          <div className="space-y-4">
            <Button
              variant={"ghost"}
              className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-lg transition-colors"
              onClick={() => handleUserInfoClick("name")}
              aria-label="이름 수정하기"
            >
              <div>
                <Text className="text-sm text-gray-600">이름</Text>
              </div>
              <div className="flex items-center space-x-2">
                <Text className="text-sm">{userInfo.name}</Text>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </Button>

            <Button
              variant="ghost"
              className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-lg transition-colors"
              onClick={() => handleUserInfoClick("birthDate")}
              aria-label="생년월일 수정하기"
            >
              <Text className="text-sm text-gray-600">생년월일</Text>
              <div className="flex items-center space-x-2">
                <Text className="text-sm">{userInfo.birthDate}</Text>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </Button>

            <Button
              variant="ghost"
              className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-lg transition-colors"
              onClick={() => handleUserInfoClick("phoneNumber")}
              aria-label="휴대폰 번호 수정하기"
            >
              <Text className="text-sm text-gray-600">휴대폰 번호</Text>
              <div className="flex items-center space-x-2">
                <Text className="text-sm">{userInfo.phoneNumber}</Text>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </Button>
          </div>
        </div>

        {/* 반려동물 관리 섹션 */}
        <div className={"w-full"}>
          <Text variant="label" className="text-lg mb-4">
            반려동물 관리
          </Text>

          <Button
            variant="ghost"
            className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-lg transition-colors"
            onClick={() => navigate("/customer/pet-manage")}
          >
            <div>
              <Text className="text-sm text-gray-600">
                {displayPetText(petList)}
              </Text>
            </div>
            <div className="flex items-center space-x-2">
              <Text className="text-sm">보러 가기</Text>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </Button>
        </div>

        {/* 이용내역 섹션 */}
        <div className={"w-full"}>
          <Text variant="label" className="text-lg mb-4">
            이용내역
          </Text>

          <Button
            variant={"ghost"}
            className="flex items-center justify-between w-full p-3 hover:bg-gray-50 rounded-lg transition-colors"
            onClick={() => navigate("/customer/usage-history")}
            aria-label="이용내역 보러가기"
          >
            <div>
              <Text className="text-sm text-gray-600">총 5건</Text>
            </div>
            <div className="flex items-center space-x-2">
              <Text className="text-sm">보러 가기</Text>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </Button>
        </div>
      </div>

      {/* 모달들 */}
      <UserInfoForm
        isOpen={isUserInfoModalOpen}
        onClose={() => setIsUserInfoModalOpen(false)}
        editField={editField}
        userInfo={userInfo}
        onSave={handleSaveUserInfo}
      />
    </div>
  );
};

export default CustomerMyPage;
