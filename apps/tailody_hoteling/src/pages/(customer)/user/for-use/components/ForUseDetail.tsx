import * as React from "react";
import { useMemo, useState, useEffect } from "react";
import {
  Button,
  Card,
  cn,
  DateInput,
  Input,
  Select,
  Text,
  toastMessage,
} from "@repo/ui";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getGroupDetail, getPetList, postUseGroupRequest } from "@repo/api";
import useHeader from "@/hook/useHeader.ts";
import { useAllGroups } from "@/hook/useAllGroups.ts";
import { useForm } from "react-hook-form";
import { useInputError } from "@/hook/useInputError.ts";
import { convertDateToString } from "@/utils/convertDateToString.ts";

const infoSectionClass = "w-full self-stretch bg-white rounded-xl flex";

type FORUSE_INFO_FORM = {
  petId: string;
  startDate: string;
  endDate: string;
  message?: string;
};

const CustomerForUseDetailPage = () => {
  const navigate = useNavigate();

  useHeader({
    title: "이용 신청",
    showBack: true,
    onBack: () => navigate(-1),
  });

  const { groups, getGroupById } = useAllGroups();

  // 방법 1: useSearchParams 훅 사용 (React Router v6)
  const [searchParams] = useSearchParams();

  const selectedGroup = useMemo(() => {
    const groupId = searchParams.get("id"); // "4"
    if (groupId) {
      return getGroupById(parseInt(groupId));
    }
  }, [groups]);

  // 현재 시간 기준으로 기본값 설정
  const now = new Date();
  const minStartDate = new Date(); // 현재 시간 + 1분
  const defaultStartDate = new Date(now.getTime() + 1 * 60 * 1000); // 현재 시간 + 1분
  const defaultEndDate = new Date(now.getTime() + 60 * 60 * 1000); // 현재 시간 + 1시간

  // 날짜 범위 상태
  const [startDate, setStartDate] = useState<Date>(defaultStartDate);
  const [endDate, setEndDate] = useState<Date>(defaultEndDate);

  const {
    register,
    watch,
    setValue,
    handleSubmit,
    formState: { errors, isDirty },
    trigger,
  } = useForm<FORUSE_INFO_FORM>({
    mode: "all", // 실시간 검증 활성화
    defaultValues: {
      petId: "",
      startDate: defaultStartDate.toISOString(),
      endDate: defaultEndDate.toISOString(),
      message: "",
    },
  });

  const { getInputError } = useInputError<FORUSE_INFO_FORM>({
    formError: errors,
  });

  const isValid = useMemo(() => {
    // 폼 필드 값 감시
    const watchedPetId = watch("petId");
    const watchedStartDate = watch("startDate");
    const watchedEndDate = watch("endDate");
    return !!watchedPetId && !!watchedStartDate && !!watchedEndDate;
  }, [watch()]);

  // startDate와 endDate가 변경될 때마다 폼 값 업데이트
  useEffect(() => {
    setValue("startDate", startDate.toISOString(), {
      shouldValidate: true,
      shouldDirty: true,
    });
    setValue("endDate", endDate.toISOString(), {
      shouldValidate: true,
      shouldDirty: true,
    });
  }, [startDate, endDate, setValue]);

  const {
    mutateAsync: postUseGroupRequestMutate,
    isPending: isUseGroupRequestPending,
  } = useMutation({
    mutationFn: (usageData: FORUSE_INFO_FORM) =>
      postUseGroupRequest({
        pathParams: {
          groupId: selectedGroup?.id || -1,
        },
        bodyParams: {
          petIds: [usageData.petId],
          usageStartAt: convertDateToString(startDate),
          usageEndAt: convertDateToString(endDate),
          message: usageData.message || "",
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        toastMessage({
          message: "이용 신청 성공",
          type: "success",
        });
        navigate("/customer/for-use/complete");
      } else {
        toastMessage({
          message: "이용 신청 실패",
          type: "error",
        });
      }
    },
    onError: () => {
      toastMessage({
        message: "이용 신청 실패",
        type: "error",
      });
    },
  });

  const {
    data: petList,
    isLoading: petListLoading,
    refetch: petListRefetch,
  } = useQuery({
    queryKey: ["getPetList"],
    queryFn: () => getPetList({}),
  });

  const handleToStartDateSelect = (date: Date | undefined) => {
    if (date) {
      setStartDate(date);
      // startDate가 변경되면 endDate가 startDate보다 이전일 경우 startDate + 1시간으로 자동 조정
      if (endDate <= date) {
        const newEndDate = new Date(date.getTime() + 60 * 60 * 1000); // startDate + 1시간
        setEndDate(newEndDate);
      }
    }
  };

  const handleToEndDateSelect = (date: Date | undefined) => {
    if (date) {
      setEndDate(date);
    }
  };

  const petOptions = useMemo(() => {
    return (
      petList?.data?.map((pet) => {
        return {
          label: pet.name,
          value: pet.id,
        };
      }) || []
    );
  }, [petList]);

  const onSubmit = async (usageForm: FORUSE_INFO_FORM) => {
    // 제출 시점에서 한 번 더 검증
    if (!isValid) {
      toastMessage({
        message: "모든 필수 항목을 올바르게 입력해주세요.",
        type: "warning",
      });
      return;
    }

    if (startDate >= endDate) {
      toastMessage({
        message: "종료 시간은 시작 시간보다 늦어야 합니다.",
        type: "warning",
      });
      return;
    }

    await postUseGroupRequestMutate(usageForm);
  };

  return (
    <form id={"usageForm"} onSubmit={handleSubmit(onSubmit)}>
      <article className="flex h-full flex-col">
        <div className="flex-1 overflow-y-auto text-left">
          <div>
            <div className="flex flex-col items-start justify-start gap-3 mb-16">
              {/* 기본정보 섹션 */}
              {!petListLoading ? (
                <section
                  className={cn(
                    infoSectionClass,
                    "flex-col p-4 gap-3 border border-[#e7e7e7]",
                  )}
                >
                  <div className="self-stretch text-lg font-bold">
                    {selectedGroup?.name}
                  </div>
                  <div className="flex-col self-stretch">
                    <InfoRow label="주소" value={selectedGroup?.name} />
                    <InfoRow
                      label="보유 하우스 갯수"
                      value={`${selectedGroup?.nodeCount} 대`}
                    />
                    <InfoRow
                      label="반려동물 사이즈 제한"
                      value={`${selectedGroup?.petWeightLimitKg ? selectedGroup?.petWeightLimitKg : "-"} kg`}
                    />
                    <InfoRow
                      label="운영시간"
                      value={`${selectedGroup?.startTime} ~ ${selectedGroup?.endTime}`}
                    />
                  </div>
                </section>
              ) : (
                <Card isLoading={petListLoading} />
              )}

              {/* 보유하우스 목록 */}
              {!petListLoading ? (
                <section className={cn(infoSectionClass, "flex-col mt-4")}>
                  <div className="flex flex-col gap-4">
                    <Text
                      variant="label"
                      className="text-lg border-b border-gray-300"
                    >
                      이용 정보
                    </Text>

                    <div className="flex flex-col gap-1 pb-4">
                      <div className="flex justify-between items-center">
                        <Text variant={"label"} className={"text-md"} bold>
                          반려동물 선택
                        </Text>
                      </div>
                      <div className="flex justify-between items-center">
                        <Select
                          className="w-full px-3 py-2"
                          {...register("petId", {
                            required: "반려동물 선택은 필수입니다.",
                          })}
                          placeholder={
                            petOptions.length === 0
                              ? "등록된 반려동물이 없습니다."
                              : "반려동물을 선택해주세요."
                          }
                          onValueChange={(petId) => setValue("petId", petId)}
                          options={petOptions}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 pb-4">
                      <div className="flex justify-between items-center">
                        <Text variant={"label"} className={"text-md"} bold>
                          이용 예정 시간
                        </Text>
                      </div>
                      <div className="flex justify-between items-center gap-2">
                        <DateInput
                          placeholder={"시작 날짜"}
                          initialValue={defaultStartDate}
                          value={startDate.toString()}
                          enableTimeSelection={true}
                          onSelectDate={handleToStartDateSelect}
                          is24Hour={true}
                          minDate={minStartDate} // 현재 시간 + 1분
                        />
                        <div>~</div>
                        <DateInput
                          placeholder={"종료 날짜"}
                          initialValue={defaultEndDate}
                          value={endDate.toString()}
                          enableTimeSelection={true}
                          onSelectDate={handleToEndDateSelect}
                          is24Hour={true}
                          minDate={startDate} // endDate는 startDate 이전 값 선택 불가능
                          disabled={!startDate} // startDate가 선택되어야 선택 가능
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 pb-4">
                      <div className="flex justify-between items-center">
                        <Text variant={"label"} className={"text-md"} bold>
                          특이사항
                        </Text>
                      </div>
                      <div className="flex justify-between items-center">
                        <Input
                          placeholder="특이사항을 입력해 주세요"
                          {...register("message")}
                        />
                      </div>
                    </div>
                  </div>
                </section>
              ) : (
                <Card isLoading={petListLoading} />
              )}
            </div>
          </div>
        </div>
        <div className="fixed bottom-0 left-0 right-0 p-4 max-w-md mx-auto">
          <Button
            form={"usageForm"}
            disabled={!isValid || isUseGroupRequestPending}
            type="submit"
            size={"lg"}
            isLoading={isUseGroupRequestPending}
          >
            이용 신청하기
          </Button>
        </div>
      </article>
    </form>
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
