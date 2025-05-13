import { Button, Card, Text } from "@repo/ui";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import PetForm, {
  PetFormType,
} from "@/pages/(user)/pet-manage/components/PetForm.tsx";
import PetCard from "@/pages/(user)/pet-manage/components/PetCard.tsx";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import getPetList from "@/api/pets/getPetList.ts";

const SKELETON_ARR = [0, 1, 2, 3, 4];

export default function PetManage() {
  const [isPetModal, setIsPetModal] = useState<{
    type?: "register" | "modified";
    isOpen: boolean;
    formData?: PetFormType;
  }>({
    type: undefined,
    isOpen: false,
  });

  // TODO HotFix 코드로 리팩터링 필수(PetForm에서도 useHeaderUpdate 실행 하고 있음)
  useHeaderUpdate(
    isPetModal.isOpen
      ? {
          showBack: true,
          title: "반려동물 등록",
          handleBack: () => {
            setIsPetModal({ type: undefined, isOpen: false });
            refetch();
          },
        } // 빈 설정(PetForm에서 덮어씀)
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
      <PetForm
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
                />
              ))
            ) : (
              <Text className="text-center text-neutral-500">
                등록한 반려동물이 없습니다.
              </Text>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
