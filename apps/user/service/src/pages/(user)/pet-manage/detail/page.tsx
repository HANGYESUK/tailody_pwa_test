import { useState } from "react";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { Button, Card, cn, Text } from "@repo/ui";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate";
import { useNavigate, useSearchParams } from "react-router-dom";
import PetForm, {
  PetFormType,
} from "@/pages/(user)/pet-manage/components/PetForm.tsx";
import { useQuery } from "@tanstack/react-query";
import getPetDetail from "@/api/pets/getPetDetail.ts";

const text =
  `포메라니안(영어: Pomeranian)은 중앙유럽(오늘날 독일 북동부, 폴란드 북서부)에 있는 포메라니아 지역에서 유래된 스피츠 종류의 반려견이다. 작고 귀여운 외모와 복슬복슬한 털이 특징이며 털빠짐이 있다. 작은 크기 때문에 소형견로 분류되는데, 포메라니안은 대형 스피츠종 개인 독일 스피츠에서 유래되었다. 이 때문에 국제애견협회에서도 포메라니안을 독일 스피츠의 일종으로 구분했고, 많은 나라에서 츠베르크슈피츠(Zwergspitz, 난쟁이 스피츠라는 뜻)로 알려져 있다. 또는 폼(Pom), 폼폼(Pom Pom)이라는 이름으로도 불린다.
이 품종은 17세기 이후 많은 왕실 일족들에게 인기를 얻었다. 영국의 빅토리아 여왕은 특히 작은 포메라니안을 소유했었고, 이로 인해 더 작은 포메라니안이 인기를 얻었다. 빅토리아 여왕의 생애 동안 포메라니안의 크기는 50%까지 줄었다. 대체로 포메라니안은 튼튼하고 건강한 개이다. 대부분의 흔한 건강 문제는 슬개골 탈구와 기관허탈이다. 또한 "흑피병"으로 불리는 피부병과 탈모증도 흔한 질병 중 하나이다. 흑피병은 개의 피부가 검은색으로 변하고 털이 거의 다 없어지는 유전 질환이다.[1] 이 품종은 현재 미국에서 가장 인기 있는 애완견 15종 중 첫번째로, 귀여운 외모로 세계적으로도 소형견으로 인기를 얻고 있다.
`.repeat(5);

const infoSectionClass =
  "w-full self-stretch px-4 py-6 bg-white rounded-xl border border-[#e7e7e7] flex";

const PetDetail = () => {
  const navigate = useNavigate();

  useHeaderUpdate({
    title: "상세정보",
    showBack: true,
    handleBack: () => navigate("/pets-manage", { replace: true }),
  });

  useBottomNavUpdate({ isShow: false });

  // 방법 1: useSearchParams 훅 사용 (React Router v6)
  const [searchParams] = useSearchParams();
  const petId = searchParams.get("id"); // "4"

  const {
    data: petDetail,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["getPetDetail", petId],
    queryFn: () => getPetDetail(petId || ""),
  });

  const [isPetModal, setIsPetModal] = useState<{
    type: "register" | "modified";
    isOpen: boolean;
    formData?: PetFormType;
  }>({
    type: "register",
    isOpen: false,
  });

  // 더보기/접기 관련 상태 및 참조
  const [isExpanded, setIsExpanded] = useState(false);

  if (isPetModal.isOpen) {
    return (
      <PetForm
        {...isPetModal}
        onClose={() => {
          setIsPetModal({ type: "modified", isOpen: false });
          refetch();
        }}
      />
    );
  }

  return (
    <article className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto">
        <div className="pb-10 pt-4">
          <div className="flex flex-col items-start justify-start gap-3">
            {/* 이미지 섹션 */}
            {!isLoading ? (
              <section className="h-[343px] w-full overflow-hidden rounded-xl border border-[#e7e7e7] bg-[#f6f6f6]">
                <img
                  src={petDetail?.data?.profileImageUrl}
                  alt="펫 이미지"
                  width={343}
                  height={343}
                  className="h-full w-full object-cover"
                />
              </section>
            ) : (
              <Card isLoading={isLoading} />
            )}

            {/* 기본정보 섹션 */}
            {!isLoading ? (
              <section className={cn(infoSectionClass, "flex-col gap-3")}>
                <div className="self-stretch text-lg font-bold">기본 정보</div>
                <div className="flex-col self-stretch">
                  <InfoRow label="이름" value={petDetail?.data?.name} />
                  <InfoRow
                    label="생년월일"
                    value={petDetail?.data?.birthDate}
                  />
                  <InfoRow
                    label="몸무게"
                    value={`${petDetail?.data?.weight} kg`}
                  />
                  <InfoRow label="성별" value={petDetail?.data?.gender} />
                </div>
              </section>
            ) : (
              <Card isLoading={isLoading} />
            )}

            {/* 품종 및 설명 섹션 */}
            {!isLoading ? (
              <section className={cn(infoSectionClass, "flex-col")}>
                <div className="mb-3 self-stretch text-2xl font-bold leading-[33.60px]">
                  포메라니안
                </div>

                <div>
                  {/* 먼저 접힌 상태의 텍스트를 보여줌 */}
                  {!isExpanded && (
                    <div>
                      <p className="line-clamp-3 text-sm font-medium text-[#6e6e6e]">
                        {text}
                      </p>
                      <button
                        onClick={() => setIsExpanded(true)}
                        className="mt-2 text-sm font-semibold text-[#653ffe]"
                      >
                        더보기
                      </button>
                    </div>
                  )}

                  {/* 펼쳐진 상태의 텍스트를 보여줌 */}
                  {isExpanded && (
                    <div>
                      <p className="text-sm font-medium text-[#6e6e6e]">
                        {text}
                      </p>
                      <button
                        onClick={() => setIsExpanded(false)}
                        className="mt-2 text-sm font-semibold text-[#653ffe]"
                      >
                        접기
                      </button>
                    </div>
                  )}
                </div>
              </section>
            ) : (
              <Card isLoading={isLoading} />
            )}
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 p-4 max-w-md mx-auto">
        <Button
          form={"findEmailForm"}
          type="button"
          size={"lg"}
          onClick={() => {
            if (petDetail?.data && petDetail?.data?.breed) {
              setIsPetModal({
                type: "modified",
                formData: {
                  petId: petDetail?.data?.id,
                  animalType: petDetail?.data?.breed.type,
                  breedId: `${petDetail?.data?.breed.id}`,
                  name: petDetail?.data?.name,
                  birthDate: petDetail.data.birthDate,
                  gender: petDetail?.data?.gender,
                  weight: petDetail?.data?.weight,
                  imageUrl: petDetail?.data?.profileImageUrl,
                  imageFileName: "",
                },
                isOpen: true,
              });
            }
          }}
        >
          수정하기
        </Button>
      </div>
    </article>
  );
};

const InfoRow = ({ label = "", value = "" }) => {
  return (
    <div className="flex items-center justify-between gap-3 self-stretch py-2">
      <div className="flex-1 text-sm font-medium text-[#bbbbbb]">{label}</div>
      <Text variant={"secondary"} className={"text-right"}>
        {value}
      </Text>
    </div>
  );
};

export default PetDetail;
