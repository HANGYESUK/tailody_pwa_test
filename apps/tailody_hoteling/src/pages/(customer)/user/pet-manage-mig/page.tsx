// CustomerPetManagePage.tsx
import { Button, Card, Text } from "@repo/ui";
import React, { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { GENDER_ENUM, getPetList } from "@repo/api";
import useHeader from "@/hook/useHeader.ts";
import { useNavigate } from "react-router-dom";
import PetCard from "@/components/common/card/PetCard.tsx";
import { useBottomNavStore } from "@/stores/useBottomNavStore.ts";
import Avatar from "@/components/common/Avatar.tsx";
import { ChevronRight } from "lucide-react";
import { calculateAge } from "@/utils/calculateAge.ts";
import { Pet } from "@/pages/(customer)/user/home/@types";
import { STATUS_ENUM } from "@/pages/(customer)/user/mypage/type";
import CustomerPetForm, {
  PetFormType,
} from "@/pages/(customer)/user/pet-manage-mig/components/PetForm.tsx";

const SKELETON_ARR = [0, 1, 2, 3, 4];

// 유틸리티 함수
const getSpeciesKorean = (species: Pet["species"]): string => {
  switch (species) {
    case "dog":
      return "강아지";
    case "cat":
      return "고양이";
    case "etc":
      return "기타";
    default:
      return "알 수 없음";
  }
};

const getSexKorean = (gender: string): string => {
  return gender === GENDER_ENUM.MALE ? "수컷" : "암컷";
};

const getStatusColor = (status?: STATUS_ENUM): string => {
  switch (status) {
    case STATUS_ENUM.REST:
      return "text-blue-600 bg-blue-50";
    case STATUS_ENUM.FEEDING:
      return "text-green-600 bg-green-50";
    case STATUS_ENUM.WALK:
      return "text-danger-600 bg-danger-50";
    default:
      return "text-gray-600 bg-gray-50";
  }
};

const getStatusText = (status?: STATUS_ENUM): string => {
  switch (status) {
    case STATUS_ENUM.REST:
      return "휴식중";
    case STATUS_ENUM.FEEDING:
      return "대기중";
    case STATUS_ENUM.WALK:
      return "산책중";
    default:
      return "일과중";
  }
};

const CustomerPetManagePage = () => {
  const [isPetModal, setIsPetModal] = useState<{
    type?: "register" | "modified";
    isOpen: boolean;
    formData?: PetFormType;
  }>({
    type: undefined,
    isOpen: false,
  });

  const { hideBottomNavbar } = useBottomNavStore();
  const navigate = useNavigate();

  useHeader(
    isPetModal.isOpen
      ? {
          showBack: true,
          title:
            isPetModal.type === "register" ? "반려동물 등록" : "반려동물 수정",
          onBack: () => {
            setIsPetModal({ type: undefined, isOpen: false });
            refetch();
          },
        }
      : { showBack: true, title: "반려동물 관리", onBack: () => navigate(-1) },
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

  useEffect(() => {
    hideBottomNavbar();
  }, [navigate, hideBottomNavbar]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  // 반려동물 아이템 클릭 핸들러 - 수정 화면으로 이동
  const handlePetItemClick = (pet: any) => {
    const formData: PetFormType = {
      petId: pet.id,
      animalType: pet.breed?.animalType || "DOG",
      breedId: pet.breed?.id?.toString() || "",
      name: pet.name,
      birthDate: pet.birthDate,
      gender: pet.gender,
      weight: pet.weight,
      imageUrl: pet.profileImageUrl || "",
      imageFileName: "",
    };

    setIsPetModal({
      type: "modified",
      isOpen: true,
      formData,
    });
  };

  if (isPetModal.isOpen) {
    return (
      <CustomerPetForm
        {...isPetModal}
        onClose={() => {
          setIsPetModal({ type: undefined, isOpen: false });
          refetch();
        }}
      />
    );
  }

  return (
    <article className="flex flex-1 flex-col items-center justify-between mb-6">
      <section className="w-full flex flex-col gap-6 self-stretch">
        <div className="flex flex-col gap-2">
          <div className="flex flex-row-reverse">
            <Button
              className={"w-100 p-0 font-bold text-primary"}
              variant={"ghost"}
              type="button"
              onClick={() => setIsPetModal({ type: "register", isOpen: true })}
              aria-label="반려동물 추가하기"
            >
              추가
            </Button>
          </div>

          <div className="flex flex-col gap-2">
            {isLoading ? (
              SKELETON_ARR.map((item) => (
                <Card key={item} className={"w-full"} isLoading={true} />
              ))
            ) : petList.length > 0 ? (
              petList.map((item: any) => (
                <div
                  key={item.id}
                  onClick={() => handlePetItemClick(item)}
                  className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-colors border border-neutral-100 rounded-xl cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handlePetItemClick(item);
                    }
                  }}
                  aria-label={`${item.name} 반려동물 정보 수정하기`}
                >
                  <div className="flex items-center gap-2 space-x-3">
                    <Avatar
                      size={"xs"}
                      image={
                        item.profileImageUrl ||
                        "https://i.pinimg.com/736x/56/6e/4c/566e4c68de2c9f06596fd24c11b45d40.jpg"
                      }
                      fallback={item.name?.charAt(0)?.toUpperCase()}
                    />
                    <div className="text-left">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-gray-900">
                          {item.name}
                        </h3>
                        <span className="text-sm text-gray-600">
                          {item?.breed?.name}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">
                        {getSpeciesKorean("dog")} · {getSexKorean(item.gender)}{" "}
                        · {calculateAge(item.birthDate)}세 · {item.weight} kg
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <ChevronRight
                      className="w-5 h-5 text-gray-400"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              ))
            ) : (
              <Text variant={"secondary"}>등록한 반려동물이 없습니다.</Text>
            )}
          </div>
        </div>
      </section>
    </article>
  );
};

export default CustomerPetManagePage;
