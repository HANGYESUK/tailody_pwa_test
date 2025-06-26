import * as React from "react";
import { Button, Card, cn, Text } from "@repo/ui";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getPetDetail } from "@repo/api";
import useHeader from "@/hook/useHeader.ts";

const infoSectionClass = "w-full self-stretch bg-white rounded-xl flex";

const CustomerForUseDetailPage = () => {
  const navigate = useNavigate();

  useHeader({
    title: "상세보기",
    showBack: true,
    handleBack: () => navigate(-1),
  });

  // 방법 1: useSearchParams 훅 사용 (React Router v6)
  const [searchParams] = useSearchParams();
  const petId = searchParams.get("id"); // "4"

  const { data: petDetail, isLoading } = useQuery({
    queryKey: ["getPetDetail", petId],
    queryFn: () => getPetDetail({ pathParams: { petId: petId || "" } }),
  });

  return (
    <article className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto text-left">
        <div>
          <div className="flex flex-col items-start justify-start gap-3 mb-16">
            {/* 기본정보 섹션 */}
            {!isLoading ? (
              <section
                className={cn(
                  infoSectionClass,
                  "flex-col p-4 gap-3 border border-[#e7e7e7]",
                )}
              >
                <div className="self-stretch text-lg font-bold">
                  {petDetail?.data?.name}
                </div>
                <div className="flex-col self-stretch">
                  <InfoRow label="주소" value={petDetail?.data?.name} />
                  <InfoRow
                    label="보유 하우스 갯수"
                    value={petDetail?.data?.birthDate}
                  />
                  <InfoRow
                    label="반려동물 사이즈 제한"
                    value={`${petDetail?.data?.weight} kg`}
                  />
                </div>
              </section>
            ) : (
              <Card isLoading={isLoading} />
            )}

            {/* 운영시간 */}
            {!isLoading ? (
              <section className={cn(infoSectionClass, "flex-col")}>
                <div className="flex flex-col gap-4">
                  <Text
                    variant="label"
                    className="text-lg border-b border-gray-300"
                  >
                    운영시간
                  </Text>

                  <div className="flex flex-col gap-3 pb-4 ml-6">
                    <div className="flex justify-between items-center">
                      <Text variant={"secondary"} className={"font-semibold"}>
                        10:00 ~ 19:00
                      </Text>
                    </div>
                  </div>
                </div>
              </section>
            ) : (
              <Card isLoading={isLoading} />
            )}

            {/* 보유하우스 목록 */}
            {!isLoading ? (
              <section className={cn(infoSectionClass, "flex-col")}>
                <div className="flex flex-col gap-4">
                  <Text
                    variant="label"
                    className="text-lg border-b border-gray-300"
                  >
                    운영시간
                  </Text>

                  <div className="flex flex-col gap-1 pb-4 ml-6">
                    <div className="flex justify-between items-center">
                      <Text variant={"label"} className={"text-md"} bold>
                        프리미엄 뮤트 하우스(MD): 3대
                      </Text>
                    </div>
                    <div className="flex justify-between items-center">
                      <Text
                        variant={"secondary"}
                        size={"xs"}
                        className={"font-semibold"}
                      >
                        굿디자인 수상 및 소음 차단 기능 2배 제품
                      </Text>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 pb-4 ml-6">
                    <div className="flex justify-between items-center">
                      <Text variant={"label"} className={"text-md"} bold>
                        프리미엄 뮤트 하우스(MD): 3대
                      </Text>
                    </div>
                    <div className="flex justify-between items-center">
                      <Text
                        variant={"secondary"}
                        size={"xs"}
                        className={"font-semibold"}
                      >
                        굿디자인 수상 및 소음 차단 기능 2배 제품
                      </Text>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 pb-4 ml-6">
                    <div className="flex justify-between items-center">
                      <Text variant={"label"} className={"text-md"} bold>
                        프리미엄 뮤트 하우스(MD): 3대
                      </Text>
                    </div>
                    <div className="flex justify-between items-center">
                      <Text
                        variant={"secondary"}
                        size={"xs"}
                        className={"font-semibold"}
                      >
                        굿디자인 수상 및 소음 차단 기능 2배 제품
                      </Text>
                    </div>
                  </div>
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
          onClick={() => navigate("/customer/for-use/complete")}
          size={"lg"}
        >
          이용 신청하기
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

export default CustomerForUseDetailPage;
