import React from "react";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Button, Card, Input, Text, toastMessage } from "@repo/ui";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  BREED_ENUM,
  GENDER_ENUM,
  getAdminPetList,
  putAdminPetUpdate,
} from "@repo/api";
import { useForm } from "react-hook-form";
import { calculateAge } from "@/utils/calculateAge.ts";

const SKELETON_ARR = [0, 1, 2, 3, 4];

export type PetFormType = {
  id?: string;
  name: string;
  species: BREED_ENUM;
  breed: string;
  breedId: number;
  gender: GENDER_ENUM;
  birthDate: string;
  weight: number;
  isNeutered: boolean;
  profileImageUrl?: string;
};

const ManagerBranchInfoManagePage = () => {
  // 폼 상태
  const {
    reset,
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<PetFormType>({
    defaultValues: {
      name: "",
      species: undefined,
      breed: "",
      breedId: 0,
      gender: GENDER_ENUM.MALE,
      birthDate: "",
      weight: 0,
      isNeutered: false,
      profileImageUrl: "",
    },
    mode: "onChange",
  });

  const userId = "hello";

  // API 호출 - 반려동물 목록 조회
  const {
    data: petList,
    refetch: petListRefetch,
    isLoading: isPetListLoading,
  } = useQuery({
    queryKey: ["getAdminPetList", userId],
    queryFn: () =>
      getAdminPetList({
        queryParams: {
          ownerId: userId,
          page: 0,
          size: 100,
        },
      }),
    enabled: !!userId,
  });

  // TODO 지점정보 수정 API로 대체
  // 반려동물 수정 mutation
  const { mutateAsync: updatePet, isPending: isUpdatePending } = useMutation({
    mutationFn: putAdminPetUpdate,
    onSuccess: () => {
      toastMessage({
        message: "반려동물 정보가 성공적으로 수정되었습니다.",
        type: "success",
      });
      petListRefetch();
      reset();
    },
    onError: (error) => {
      console.error("Pet update failed:", error);
      toastMessage({
        message: "반려동물 정보 수정에 실패했습니다.",
        type: "error",
      });
    },
  });

  // 폼 제출 핸들러
  const onSubmit = async (data: PetFormType) => {
    try {
      const petData = {
        name: data.name,
        birthDate: data.birthDate,
        breedId: data.breedId,
        weight: data.weight,
        gender: data.gender,
        profileImageUrl: data.profileImageUrl,
        desexualized: data.isNeutered,
        ownerId: userId,
      };

      // 수정
      await updatePet({
        pathParams: { petId: "" },
        bodyParams: petData,
      });
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  // 취소 핸들러
  const handleCancel = () => {
    reset({
      name: "",
      breed: "",
      breedId: 0,
      gender: GENDER_ENUM.MALE,
      birthDate: "",
      weight: 0,
      isNeutered: false,
      profileImageUrl: "",
    });
  };

  // 로딩 상태 체크
  const isLoading = isUpdatePending;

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
                  이름 *
                </Text>
                <Input
                  type="text"
                  {...register("name", {
                    required: "이름을 입력해주세요.",
                    minLength: {
                      value: 1,
                      message: "이름은 최소 1자 이상이어야 합니다.",
                    },
                  })}
                  className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                  placeholder="반려동물 이름을 입력하세요"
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
                  연락처 *
                </Text>
                <Input
                  type="text"
                  {...register("name", {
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
                {errors.name && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </Text>
                )}
              </div>

              {/* 주소 */}
              <div>
                <Text variant={"label"} size={"sm"} className="mb-2">
                  주소 *
                </Text>
                <Input
                  type="text"
                  {...register("name", {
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
                {errors.name && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </Text>
                )}
              </div>

              {/* 운영시간 */}
              <div>
                <Text variant={"label"} size={"sm"} className="mb-2">
                  운영시간 *
                </Text>
                <Input
                  type="text"
                  {...register("name", {
                    required: "운영시간은 필수 입니다.",
                    minLength: {
                      value: 1,
                      message: "운영시간은 최소 1자 이상이어야 합니다.",
                    },
                  })}
                  className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                  placeholder="운영시간을 입력하세요"
                  disabled={isLoading}
                />
                {errors.name && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </Text>
                )}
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
                  {...register("weight", {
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
                {errors.weight && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.weight.message}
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
                  {...register("name", {
                    required: "소개는 필수 입니다.",
                    minLength: {
                      value: 1,
                      message: "소개는 최소 1자 이상이어야 합니다.",
                    },
                  })}
                  className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                  placeholder="소개를 입력하세요"
                  disabled={isLoading}
                />
                {errors.name && (
                  <Text className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </Text>
                )}
              </div>

              {/* 액션 버튼들 */}
              <div className="flex gap-3 pt-4 w-1/4">
                <Button
                  type="submit"
                  size={"sm"}
                  className="flex-1"
                  disabled={isLoading}
                >
                  {isLoading ? "처리중..." : "수정하기"}
                </Button>
                <Button
                  size={"sm"}
                  onClick={handleCancel}
                  variant="secondary"
                  className="flex-1"
                  disabled={isLoading}
                >
                  취소하기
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
              {isPetListLoading ? (
                SKELETON_ARR.map((item) => (
                  <Card key={item} className="w-full" isLoading={true} />
                ))
              ) : petList?.data?.content &&
                petList?.data?.content?.length > 0 ? (
                petList?.data?.content?.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-1">
                      <div className={"flex items-center justify-start gap-2"}>
                        <Text variant="label" className="font-medium">
                          {item.name}
                        </Text>
                        <Text variant="secondary" bold>
                          {item.breed.name}
                        </Text>
                        <Text size={"sm"}>
                          {calculateAge(item.birthDate)} 살
                        </Text>
                        <Text size={"sm"} variant="secondary">
                          {item.gender === GENDER_ENUM.MALE ? "수컷" : "암컷"}
                        </Text>
                        {item.desexualized && (
                          <Text size={"sm"} className="text-green-600">
                            중성화 완료
                          </Text>
                        )}
                      </div>
                    </div>
                  </div>
                ))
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
