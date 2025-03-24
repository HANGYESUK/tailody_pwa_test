// PetListDrawer 컴포넌트 생성
import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import getPetList from "@/api/pets/getPetList.ts";
import {
  Button,
  Card,
  CardContent,
  Checkbox,
  Drawer,
  Paws,
  Text,
  toastMessage,
} from "@repo/ui";
import { HouseIcon } from "lucide-react";
import ImageCard from "@/components/common/ImageCard.tsx";
import { AiFillHeart } from "react-icons/ai";
import { GENDER_ENUM } from "@/api/pets/postRegPet.ts";
import postPetResidents from "@/api/pets/postPetResidents.ts";

interface PetListDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  houseId: string;
  selectedPetIds?: string[];
  onSubmit: (selectedPets: string[]) => void;
}

const SKELETON_ARR = [0, 1, 2, 3, 4, 5];

const PetListDrawer = ({
  open,
  onOpenChange,
  houseId,
  selectedPetIds,
  onSubmit,
}: PetListDrawerProps) => {
  // 선택된 반려동물 상태
  const [selectedPets, setSelectedPets] = useState<string[]>([]);

  // 펫 선택 핸들러
  const handlePetSelect = (id: string) => {
    setSelectedPets((prev) => {
      if (prev.includes(id)) {
        return prev.filter((petId) => petId !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  // 컴포넌트 내에서 펫 리스트 API 호출
  const { data: petList, isLoading } = useQuery({
    queryKey: ["getPetList"],
    queryFn: () => getPetList(),
    enabled: open,
  });

  const parseToISOFormat = (dateString: string) => {
    // 입력된 문자열로부터 Date 객체 생성
    const date = new Date(dateString);

    // 날짜가 유효한지 확인
    if (isNaN(date.getTime())) {
      throw new Error("유효하지 않은 날짜 형식입니다.");
    }

    // ISO 형식으로 변환 (YYYY-MM-DDTHH:MM:SS)
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // 월은 0부터 시작하므로 +1 필요
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}T00:00:00`;
  };

  const { mutateAsync: petResidents } = useMutation({
    mutationKey: ["postPetResidents", houseId, selectedPets],
    mutationFn: () =>
      postPetResidents(houseId, {
        petIds: selectedPets,
        checkInDate: parseToISOFormat(new Date().toDateString()),
      }),
  });

  // 입주하기 버튼 클릭 시 선택된 펫 목록 전달
  const handleSubmit = async () => {
    await petResidents();
    onOpenChange(false);
  };

  useEffect(() => {
    const result =
      petList?.data?.filter((item) => {
        if (selectedPetIds?.includes(item.id)) {
          return item.id;
        }
      }) || [];

    if (result.length > 0) {
      setSelectedPets(result.map((item) => item.id));
    }
  }, [selectedPetIds, petList]);

  return (
    <Drawer
      open={open}
      onOpenChange={onOpenChange}
      style={{ maxHeight: "85vh" }}
    >
      <div className="flex flex-col p-4 overflow-hidden">
        <div className="flex justify-center items-center mb-4">
          <Text variant={"label"} className="font-bold">
            반려동물 입주
          </Text>
        </div>
        {/* 스크롤 영역 - 최대 높이 설정 및 오버플로우 처리 */}
        <div className="flex flex-col gap-3 flex-1 overflow-y-auto mb-6 max-h-[calc(80vh-120px)]">
          {isLoading ? (
            SKELETON_ARR.map((item) => (
              <Card key={item} className={"w-full"} isLoading={true} />
            ))
          ) : petList?.data?.length && petList.data.length > 0 ? (
            petList.data.map((pet) => (
              <div key={pet.id} className="flex items-center gap-2">
                <div className="flex-1">
                  <CheckablePetCard
                    pet={{
                      id: pet.id,
                      name: pet.name,
                      race: pet.breed.type,
                      gender: pet.gender,
                      image: pet.profileImageUrl,
                      residenceStatus:
                        pet.residenceInfo === null
                          ? "입주가능"
                          : pet.residenceInfo.houseInfo.displayName,
                    }}
                    disabled={
                      !selectedPets.includes(pet.id) &&
                      pet.residenceInfo !== null
                    }
                    selectedPets={selectedPets}
                    handlePetSelect={handlePetSelect}
                  />
                </div>
              </div>
            ))
          ) : (
            <div className="w-full flex flex-col items-center justify-center p-8">
              <Text className="text-center text-neutral-500">
                선택한 조건에 맞는 하우스가 없습니다.
              </Text>
            </div>
          )}
        </div>
        <div className="flex gap-2 mt-auto">
          <Button size="lg" className="flex-1" onClick={handleSubmit}>
            입주하기
          </Button>
        </div>
      </div>
    </Drawer>
  );
};

// 체크 가능한 PetCard 컴포넌트
interface CheckablePetCardProps {
  pet: {
    id: string;
    name: string;
    race: string;
    gender: GENDER_ENUM;
    image: string;
    residenceStatus: string;
  };
  selectedPets: string[];
  handlePetSelect: (id: string) => void;
  disabled?: boolean; // disabled 속성 추가
}

const CheckablePetCard = ({
  pet,
  selectedPets,
  handlePetSelect,
  disabled = false, // 기본값은 false
}: CheckablePetCardProps) => {
  // 카드 클릭 핸들러
  const handleCardClick = () => {
    if (!disabled) {
      handlePetSelect(pet.id);
    } else {
      toastMessage({
        message: "이미 입주한 반려동물 입니다.",
        type: "error",
      });
    }
  };

  return (
    <Card
      className={`bg-neutral-50 w-full transition-all ${
        selectedPets.includes(pet.id)
          ? "border-2 border-brand-500"
          : "border border-neutral-50"
      } ${
        disabled
          ? "opacity-60 cursor-not-allowed"
          : "cursor-pointer hover:shadow-sm"
      }`}
      onClick={handleCardClick}
    >
      <CardContent className="p-4">
        <div className="flex h-[156px] items-center justify-start gap-3">
          <Checkbox
            checked={selectedPets.includes(pet.id)}
            onChange={handleCardClick}
            disabled={disabled}
          />
          {/* 이미지 섹션 */}
          <ImageCard
            imageClassName={`w-[115px] h-[115px] ${disabled ? "grayscale" : ""}`}
            image={pet.image}
            title={pet.name}
          />

          {/* 정보 섹션 */}
          <div className="flex grow flex-col justify-center gap-2">
            <div className="flex h-[46px] items-center justify-between rounded-xl border border-neutral-50 bg-white px-3 py-2">
              <div className="flex items-center gap-0.5">
                <Paws
                  className={`h-5 w-5 ${disabled ? "text-neutral-300" : "text-neutral-400"}`}
                />
                <Text
                  size={"sm"}
                  className={disabled ? "text-neutral-400" : ""}
                >
                  종류
                </Text>
              </div>
              <div className="flex items-center gap-0.5">
                <Text
                  variant={"secondary"}
                  size={"sm"}
                  className={disabled ? "text-neutral-400" : ""}
                >
                  {pet.race || "- "}
                </Text>
              </div>
            </div>

            <div className="flex h-[46px] items-center justify-between rounded-xl border border-neutral-50 bg-white px-3 py-2">
              <div className="flex items-center gap-0.5">
                <AiFillHeart
                  className={`h-5 w-5 ${disabled ? "text-neutral-300" : "text-neutral-400"}`}
                />
                <Text
                  size={"sm"}
                  className={disabled ? "text-neutral-400" : ""}
                >
                  성별
                </Text>
              </div>
              <div className="flex items-center gap-0.5">
                <Text
                  variant={"secondary"}
                  size={"sm"}
                  className={disabled ? "text-neutral-400" : ""}
                >
                  {pet.gender || "- "}
                </Text>
              </div>
            </div>
            <div className="flex h-[46px] items-center justify-between rounded-xl border border-neutral-50 bg-white px-3 py-2">
              <div className="flex items-center gap-0.5">
                <HouseIcon
                  className={`h-5 w-5 ${disabled ? "text-neutral-300" : "text-neutral-400"}`}
                />
                <Text
                  size={"sm"}
                  className={disabled ? "text-neutral-400" : ""}
                >
                  입주상태
                </Text>
              </div>
              <div className="flex items-center gap-0.5">
                <Text
                  variant={"secondary"}
                  size={"sm"}
                  className={disabled ? "text-neutral-400" : ""}
                >
                  {pet.residenceStatus || "- "}
                </Text>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PetListDrawer;
