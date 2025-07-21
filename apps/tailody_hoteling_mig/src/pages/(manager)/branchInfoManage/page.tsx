import React, { useEffect } from "react";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Button, Card, Input, Text, toastMessage } from "@repo/ui";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  BREED_ENUM,
  GENDER_ENUM,
  getAdminPetList,
  getGroupDetail,
  GetGroupDetailResponse,
  getHouseAssignment,
  putAdminPetUpdate,
  putGroupDetail,
} from "@repo/api";
import { useForm } from "react-hook-form";
import { calculateAge } from "@/utils/calculateAge.ts";
import { useAllGroups } from "@/hook/useAllGroups.ts";

const SKELETON_ARR = [0, 1, 2, 3, 4];

export type BranchForm = GetGroupDetailResponse;

const ManagerBranchInfoManagePage = () => {
  // 폼 상태
  const {
    reset,
    handleSubmit,
    register,
    formState: { errors, isDirty },
  } = useForm<BranchForm>({
    mode: "all",
  });

  const { selectedGroup } = useAllGroups();

  const { data: houseAssignment, isLoading: isHouseAssignmentLoading } =
    useQuery({
      queryKey: ["getHouseAssignment", selectedGroup?.id],
      enabled: !!selectedGroup?.id,
      queryFn: () => {
        // selectedGroup?.id가 undefined가 아님을 TypeScript에게 보장
        if (selectedGroup?.id) {
          return getHouseAssignment({
            pathParams: { groupId: selectedGroup.id },
          });
        }
      },
    });

  // API 호출 - 지점 상세 조회
  const {
    data: groupDetail,
    refetch: groupDetailRefetch,
    isLoading: isGroupDetailLoading,
  } = useQuery({
    queryKey: ["getGroupDetail", selectedGroup?.id],
    queryFn: () =>
      getGroupDetail({
        pathParams: { groupId: selectedGroup?.id || 0 },
      }),
    enabled: !!selectedGroup?.id,
  });

  const { mutateAsync: updateGroupDetail, isPending: isUpdateGroupDetail } =
    useMutation({
      mutationFn: putGroupDetail,
      onSuccess: () => {
        toastMessage({
          message: "지점 정보가 성공적으로 수정되었습니다.",
          type: "success",
        });
        groupDetailRefetch();
        reset();
      },
      onError: (error) => {
        console.error("Pet update failed:", error);
        toastMessage({
          message: "지 정보 수정에 실패했습니다.",
          type: "error",
        });
      },
    });

  // 폼 제출 핸들러
  const onSubmit = async (data: BranchForm) => {
    try {
      if (!!selectedGroup?.id) {
        // 수정
        await updateGroupDetail({
          pathParams: { groupId: selectedGroup?.id },
          bodyParams: data,
        });
      }
    } catch (error) {
      console.error("폼 제출 실패 :", error);
    }
  };

  // 취소 핸들러
  const handleCancel = () => {
    reset({});
  };

  // 로딩 상태 체크
  const isLoading =
    isUpdateGroupDetail || isHouseAssignmentLoading || isGroupDetailLoading;

  useEffect(() => {
    if (groupDetail?.data) {
      reset({
        ...groupDetail.data,
      });
    }
  }, [groupDetail]);

  return (
    <div className={"min-h-screen"}>
      <FunctionLayout title="지점 정보" />
      <div className="flex h-full gap-6 p-6">
        {/* 우측 폼 영역 */}
        <div className="flex-1 overflow-y-hidden text-left">
          <Card className="p-6 h-full overflow-y-auto">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* 이름 */}
              <div>
                <Text variant={"label"} size={"sm"} className="mb-2">
                  이름 <span className={"text-red-500"}>*</span>
                </Text>
                <Input
                  type="text"
                  {...register("name", {
                    required: "이름은 필수입니다.",
                    minLength: {
                      value: 1,
                      message: "이름은 최소 1자 이상이어야 합니다.",
                    },
                  })}
                  className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                  placeholder="이름을 입력하세요"
                  disabled={isLoading}
                />
                {errors.name && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </Text>
                )}
              </div>

              {/* 연락처 */}
              <div>
                <Text variant={"label"} size={"sm"} className="mb-2">
                  연락처 <span className={"text-red-500"}>*</span>
                </Text>
                <Input
                  type="text"
                  {...register("contactPhone", {
                    required: "연락처는 필수 입니다.",
                    minLength: {
                      value: 1,
                      message: "연락처는 최소 1자 이상이어야 합니다.",
                    },
                  })}
                  className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                  placeholder="연락처를 입력하세요"
                  disabled={isLoading}
                />
                {errors.contactPhone && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.contactPhone.message}
                  </Text>
                )}
              </div>

              {/* 주소 */}
              <div>
                <Text variant={"label"} size={"sm"} className="mb-2">
                  주소 <span className={"text-red-500"}>*</span>
                </Text>
                <Input
                  type="text"
                  {...register("location", {
                    required: "주소는 필수 입니다.",
                    minLength: {
                      value: 1,
                      message: "주소는 최소 1자 이상이어야 합니다.",
                    },
                  })}
                  className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                  placeholder="주소를 입력하세요"
                  disabled={isLoading}
                />
                {errors.location && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.location.message}
                  </Text>
                )}
              </div>

              {/* 운영시간 */}
              <div>
                <Text variant={"label"} size={"sm"} className="mb-2">
                  운영시간 <span className={"text-red-500"}>*</span>
                </Text>
                <div className={"flex gap-4 justify-between items-center"}>
                  <div>
                    <Input
                      type="text"
                      {...register("startTime", {
                        required: "운영시간(시작)은 필수 입니다.",
                        minLength: {
                          value: 1,
                          message:
                            "운영시간(시작)은 최소 1자 이상이어야 합니다.",
                        },
                      })}
                      className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                      placeholder="운영시간을 입력하세요"
                      disabled={isLoading}
                    />
                    {errors.startTime && (
                      <Text className="text-red-500 text-sm mt-1">
                        {errors.startTime.message}
                      </Text>
                    )}
                  </div>
                  <div>시</div>
                  <div>~</div>
                  <div>
                    <Input
                      type="text"
                      {...register("endTime", {
                        required: "운영시간(마감)은 필수 입니다.",
                        minLength: {
                          value: 1,
                          message:
                            "운영시간(마감)은 최소 1자 이상이어야 합니다.",
                        },
                      })}
                      className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                      placeholder="운영시간을 입력하세요"
                      disabled={isLoading}
                    />
                    {errors.endTime && (
                      <Text className="text-red-500 text-sm mt-1">
                        {errors.endTime.message}
                      </Text>
                    )}
                  </div>
                  <div>시</div>
                </div>
              </div>

              {/* 반려동물 사이즈 제한 */}
              <div>
                <Text variant={"label"} size={"sm"} className="mb-2">
                  반려동물 사이즈 제한(kg)
                </Text>
                <Input
                  type="number"
                  step="0.1"
                  min="0"
                  {...register("petWeightLimitKg", {
                    min: {
                      value: 0,
                      message: "몸무게는 0 이상이어야 합니다.",
                    },
                    valueAsNumber: true,
                  })}
                  className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                  placeholder="제한할 반려동물 사이즈를 입력하세요"
                  disabled={isLoading}
                />
                {errors.petWeightLimitKg && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.petWeightLimitKg.message}
                  </Text>
                )}
              </div>

              {/* 소개 */}
              <div>
                <Text variant={"label"} size={"sm"} className="mb-2">
                  소개
                </Text>
                <Input
                  type="text"
                  {...register("description")}
                  className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                  placeholder="소개를 입력하세요"
                  disabled={isLoading}
                />
              </div>

              {/* 액션 버튼들 */}
              <div className="flex gap-3 pt-4 w-1/4">
                <Button
                  type="submit"
                  size={"sm"}
                  className="flex-1"
                  disabled={isLoading || !isDirty || !errors}
                >
                  {isLoading ? "처리중..." : "수정하기"}
                </Button>
              </div>
            </form>
          </Card>
        </div>
        {/* 좌측 목록 영역 */}
        <div className={"flex-1"}>
          <Card className="p-6 h-full text-left">
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1">
                <Text variant="label" size="lg">
                  보유하우스 목록
                </Text>
              </div>
            </div>

            <div className="space-y-4">
              {isLoading ? (
                SKELETON_ARR.map((item) => (
                  <Card key={item} className="w-full" isLoading={true} />
                ))
              ) : houseAssignment?.data ? (
                houseAssignment?.data?.map((item) => {
                  return (
                    <div
                      key={item.productSpec.id}
                      className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex-1">
                        <div
                          className={"flex items-center justify-between gap-2"}
                        >
                          <Text variant="label" className="font-medium">
                            {item.productSpec.description}
                          </Text>
                          <Text variant="secondary" bold>
                            {item.stats.total} 개
                          </Text>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div
                  className={"flex justify-center items-center h-full w-full"}
                >
                  <Text className="text-gray-500" bold>
                    등록된 하우스가 없습니다.
                  </Text>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ManagerBranchInfoManagePage;
