import { Button, Card, Text } from "@repo/ui";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { useNavigate } from "react-router-dom";
import PetForm, {
  PetFormType,
} from "@/pages/(user)/pet-manage/components/PetForm.tsx";
import PetCard from "@/pages/(user)/pet-manage/components/PetCard.tsx";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import getPetList from "@/api/pets/getPetList.ts";

const SKELETON_ARR = [0, 1, 2, 3, 4];

export default function PetManage() {
  const navigate = useNavigate();

  const [isPetModal, setIsPetModal] = useState<{
    type?: "register" | "modified";
    isOpen: boolean;
    formData?: PetFormType;
  }>({
    type: "register",
    isOpen: false,
  });

  useHeaderUpdate({
    showBack: false,
    title: "반려동물 관리",
    handleBack: () => navigate(-1),
  });

  const {
    data: petList,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["getPetList"],
    queryFn: () => getPetList(),
  });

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
            ) : petList?.data?.length && petList?.data?.length > 0 ? (
              petList.data.map((item) => (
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
