import { Button, Card, Text } from "@repo/ui";
import React, { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getPetList } from "@repo/api";
import useHeader from "@/hook/useHeader.ts";
import { useNavigate } from "react-router-dom";
import PetCard from "@/components/common/card/PetCard.tsx";
import CustomerPetForm, {
  PetFormType,
} from "@/pages/(customer)/user/pet-manage/components/CustomerPetForm.tsx";

const SKELETON_ARR = [0, 1, 2, 3, 4];

export default function CustomerPetManagePage() {
  const [isPetModal, setIsPetModal] = useState<{
    type?: "register" | "modified";
    isOpen: boolean;
    formData?: PetFormType;
  }>({
    type: undefined,
    isOpen: false,
  });

  const navigate = useNavigate();

  // TODO HotFix 코드로 리팩터링 필수(PetForm에서도 useHeader 실행 하고 있음)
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
      : { showBack: false, title: "반려동물 관리" },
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
    refetch();
  }, []);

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
              className={"w-100 p-0 font-bold"}
              variant={"ghost"}
              type="button"
              onClick={() => setIsPetModal({ type: "register", isOpen: true })}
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
              petList.map((item) => (
                <PetCard
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  race={item.breed.name}
                  gender={item.gender}
                  image={item.profileImageUrl}
                  buttonTitle={"상세보기"}
                  onClickBtn={() => {
                    navigate(`/customer/pets-manage/detail?id=${item.id}`);
                    // setIsPetModal({
                    //   type: "modified",
                    //   formData: {
                    //     petId: item?.id,
                    //     animalType: item?.breed.type,
                    //     breedId: `${item?.breed.id}`,
                    //     name: item?.name,
                    //     birthDate: item.birthDate,
                    //     gender: item?.gender,
                    //     weight: item?.weight,
                    //     imageUrl: item?.profileImageUrl,
                    //     imageFileName: "",
                    //   },
                    //   isOpen: true,
                    // });
                  }}
                />
              ))
            ) : (
              <Text variant={"secondary"}>등록한 반려동물이 없습니다.</Text>
            )}
          </div>
          <div className="fixed bottom-0 left-0 right-0 p-4 max-w-md mx-auto ">
            <Button size={"lg"} onClick={() => navigate(-1)}>
              완료
            </Button>
          </div>
        </div>
      </section>
    </article>
  );
}
