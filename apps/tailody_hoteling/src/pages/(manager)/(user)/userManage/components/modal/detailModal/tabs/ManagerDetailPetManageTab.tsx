import React, { useState } from "react";
import { Card, Checkbox, DateInput, Input, Select, Text } from "@repo/ui";
import { useQuery } from "@tanstack/react-query";
import {
  BREED_ENUM,
  GENDER_ENUM,
  getBreedList,
  getGroupMemberPets,
  GetGroupMemberPetsContent,
} from "@repo/api";
import { Controller, useForm } from "react-hook-form";
import { calculateAge } from "@/utils/calculateAge.ts";
import { useAllGroups } from "@/hook/useAllGroups.ts";

const SKELETON_ARR = [0, 1, 2, 3, 4];

interface PetManageTabProps {
  userId: string;
}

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

// 분류 옵션
const specOptions = [
  {
    label: "강아지",
    value: BREED_ENUM.DOG,
  },
  {
    label: "고양이",
    value: BREED_ENUM.CAT,
  },
];

const genderOptions = [
  {
    label: "수컷",
    value: GENDER_ENUM.MALE,
  },
  {
    label: "암컷",
    value: GENDER_ENUM.FEMALE,
  },
];

const ManagerDetailPetManageTab = ({ userId }: PetManageTabProps) => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingItem, setEditingItem] =
    useState<GetGroupMemberPetsContent | null>(null);

  const { selectedGroup } = useAllGroups();

  // 폼 상태
  const { setValue, watch } = useForm<PetFormType>({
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

  // 현재 선택된 분류 watch
  const selectedSpecies = watch("species");

  // API 호출 - 반려동물 목록 조회
  const {
    data: petList,
    refetch: petListRefetch,
    isLoading: isPetListLoading,
  } = useQuery({
    queryKey: ["getGroupMemberPets", userId, selectedGroup?.id],
    queryFn: () =>
      getGroupMemberPets({
        pathParams: {
          groupId: selectedGroup?.id || -1,
          memberId: userId || "",
        },
        queryParams: {
          page: 0,
          size: 100,
        },
      }),
    enabled: !!userId,
  });

  // API 호출 - 품종 목록 조회 (분류에 따라)
  const { data: breedList, isLoading: isBreedListLoading } = useQuery({
    queryKey: ["getBreedList", selectedSpecies],
    queryFn: () => getBreedList(selectedSpecies),
    enabled: !!selectedSpecies,
  });

  // 수정 버튼 클릭
  const handleEditClick = (item: GetGroupMemberPetsContent) => {
    setValue("name", item.name);
    setValue("species", item.breed.type as BREED_ENUM);
    setValue("breed", item.breed.name);
    setValue("breedId", item.breed.id);
    setValue("gender", item.gender);
    setValue("birthDate", item.birthDate);
    setValue("isNeutered", item.desexualized);
    setValue("weight", item.weight);
    setValue("profileImageUrl", item.profileImageUrl || "");

    setEditingItem(item);
    setIsFormVisible(true);
  };

  // 생년월일 선택 핸들러
  const handleBirthDateSelect = (date: Date | undefined) => {
    if (date) {
      // ISO 형식으로 변환 (YYYY-MM-DD)
      const isoString = date.toISOString().split("T")[0];
      setValue("birthDate", isoString);
    }
  };

  // 품종 옵션 생성 (API 데이터 기반)
  const breedOptions = React.useMemo(() => {
    if (!breedList?.data) return [];

    return breedList.data.map((breed) => ({
      label: breed.name,
      value: breed.id.toString(),
    }));
  }, [breedList]);

  return (
    <div className="flex h-full gap-6 p-6">
      {/* 좌측 목록 영역 */}
      <div className={isFormVisible ? "flex-1" : "w-full"}>
        <Card className="p-6 h-full">
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1">
              <Text variant="label" size="lg">
                반려동물 목록
              </Text>
            </div>
          </div>

          <div className="space-y-4">
            {isPetListLoading ? (
              SKELETON_ARR.map((item) => (
                <Card key={item} className="w-full" isLoading={true} />
              ))
            ) : petList?.data && petList?.data.content.length > 0 ? (
              petList?.data?.content.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors"
                  onClick={() => handleEditClick(item)}
                >
                  <div className="flex-1">
                    <div className={"flex items-center justify-start gap-2"}>
                      <Text variant="label" className="font-medium">
                        {item.name}
                      </Text>
                      <Text variant="secondary" bold>
                        {item.breed.name}
                      </Text>
                      <Text size={"sm"}>{calculateAge(item.birthDate)} 살</Text>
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
              <div className="flex justify-center items-center h-[260px] w-full">
                <div className="flex-col text-center text-gray-500">
                  <div>
                    <Text>등록된 반려동물이 없습니다.</Text>
                  </div>
                  <div>
                    <Text size="sm" className="mt-2">
                      추가 버튼을 눌러 새로운 반려동물을 등록하세요.
                    </Text>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/*TODO 매니저가 고객의 정보를 수정할 가능성이 있음으로 코드를 삭제하지 않고 주석 처리함. 25.07.22*/}
      {/*/!* 우측 폼 영역 *!/*/}
      {/*{isFormVisible && (*/}
      {/*  <div className="w-1/2 overflow-y-hidden">*/}
      {/*    <Card className="p-6 h-full overflow-y-auto">*/}
      {/*      <div className="flex justify-between items-center mb-6">*/}
      {/*        <Text variant="label" size="lg">*/}
      {/*          {editingItem ? "반려동물 수정" : "반려동물 추가"}*/}
      {/*        </Text>*/}
      {/*      </div>*/}

      {/*      /!* 분류 *!/*/}
      {/*      <div>*/}
      {/*        <Text size="sm" className="text-gray-600 mb-2">*/}
      {/*          분류 **/}
      {/*        </Text>*/}
      {/*        <Controller*/}
      {/*          name="species"*/}
      {/*          control={control}*/}
      {/*          rules={{ required: "분류를 선택해주세요." }}*/}
      {/*          render={({ field }) => (*/}
      {/*            <Select*/}
      {/*              value={field.value}*/}
      {/*              onValueChange={(value) => {*/}
      {/*                field.onChange(value);*/}
      {/*                setValue("breed", ""); // 분류 변경 시 품종 초기화*/}
      {/*                setValue("breedId", 0);*/}
      {/*              }}*/}
      {/*              placeholder="분류를 선택해주세요."*/}
      {/*              options={specOptions}*/}
      {/*              disabled={true}*/}
      {/*            />*/}
      {/*          )}*/}
      {/*        />*/}
      {/*        {errors.species && (*/}
      {/*          <Text className="text-red-500 text-sm mt-1">*/}
      {/*            {errors.species.message}*/}
      {/*          </Text>*/}
      {/*        )}*/}
      {/*      </div>*/}

      {/*      /!* 품종 *!/*/}
      {/*      <div>*/}
      {/*        <Text size="sm" className="text-gray-600 mb-2">*/}
      {/*          품종 **/}
      {/*        </Text>*/}
      {/*        <Controller*/}
      {/*          name="breed"*/}
      {/*          control={control}*/}
      {/*          rules={{ required: "품종을 선택해주세요." }}*/}
      {/*          render={({ field }) => (*/}
      {/*            <Select*/}
      {/*              value={field.value}*/}
      {/*              onValueChange={(value) => {*/}
      {/*                field.onChange(value);*/}
      {/*                const selectedBreed = breedOptions.find(*/}
      {/*                  (option) => option.label === value,*/}
      {/*                );*/}
      {/*                if (selectedBreed) {*/}
      {/*                  setValue("breedId", parseInt(selectedBreed.value));*/}
      {/*                }*/}
      {/*              }}*/}
      {/*              placeholder={*/}
      {/*                !selectedSpecies*/}
      {/*                  ? "먼저 분류를 선택해주세요."*/}
      {/*                  : isBreedListLoading*/}
      {/*                    ? "품종 목록을 불러오는 중..."*/}
      {/*                    : "품종을 선택해주세요."*/}
      {/*              }*/}
      {/*              options={breedOptions.map((option) => ({*/}
      {/*                label: option.label,*/}
      {/*                value: option.label,*/}
      {/*              }))}*/}
      {/*              disabled={true}*/}
      {/*            />*/}
      {/*          )}*/}
      {/*        />*/}
      {/*        {errors.breed && (*/}
      {/*          <Text className="text-red-500 text-sm mt-1">*/}
      {/*            {errors.breed.message}*/}
      {/*          </Text>*/}
      {/*        )}*/}
      {/*      </div>*/}

      {/*      /!* 이름 *!/*/}
      {/*      <div>*/}
      {/*        <Text size="sm" className="text-gray-600 mb-2">*/}
      {/*          이름 **/}
      {/*        </Text>*/}
      {/*        <Input*/}
      {/*          type="text"*/}
      {/*          {...register("name", {*/}
      {/*            required: "이름을 입력해주세요.",*/}
      {/*            minLength: {*/}
      {/*              value: 1,*/}
      {/*              message: "이름은 최소 1자 이상이어야 합니다.",*/}
      {/*            },*/}
      {/*          })}*/}
      {/*          className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"*/}
      {/*          placeholder="반려동물 이름을 입력하세요"*/}
      {/*          disabled={true}*/}
      {/*        />*/}
      {/*        {errors.name && (*/}
      {/*          <Text className="text-red-500 text-sm mt-1">*/}
      {/*            {errors.name.message}*/}
      {/*          </Text>*/}
      {/*        )}*/}
      {/*      </div>*/}

      {/*      /!* 생년월일 *!/*/}
      {/*      <div className={"flex-col items-start justify-start gap-2"}>*/}
      {/*        <div>*/}
      {/*          <Text size="sm" className="text-gray-600 mb-2">*/}
      {/*            생년월일 **/}
      {/*          </Text>*/}
      {/*        </div>*/}
      {/*        <div>*/}
      {/*          <Controller*/}
      {/*            name="birthDate"*/}
      {/*            control={control}*/}
      {/*            rules={{ required: "생년월일을 선택해주세요." }}*/}
      {/*            render={({ field }) => {*/}
      {/*              return (*/}
      {/*                <DateInput*/}
      {/*                  placeholder={"생년월일"}*/}
      {/*                  initialValue={*/}
      {/*                    field.value ? new Date(field.value) : new Date()*/}
      {/*                  }*/}
      {/*                  value={field.value}*/}
      {/*                  onSelectDate={handleBirthDateSelect}*/}
      {/*                  disabled={true}*/}
      {/*                />*/}
      {/*              );*/}
      {/*            }}*/}
      {/*          />*/}
      {/*          {errors.birthDate && (*/}
      {/*            <Text className="text-red-500 text-sm mt-1">*/}
      {/*              {errors.birthDate.message}*/}
      {/*            </Text>*/}
      {/*          )}*/}
      {/*        </div>*/}
      {/*      </div>*/}

      {/*      /!* 성별 *!/*/}
      {/*      <div>*/}
      {/*        <Text size="sm" className="text-gray-600 mb-2">*/}
      {/*          성별 **/}
      {/*        </Text>*/}
      {/*        <Controller*/}
      {/*          name="gender"*/}
      {/*          control={control}*/}
      {/*          rules={{ required: "성별을 선택해주세요." }}*/}
      {/*          render={({ field }) => (*/}
      {/*            <Select*/}
      {/*              value={field.value}*/}
      {/*              onValueChange={field.onChange}*/}
      {/*              placeholder="성별을 선택해주세요."*/}
      {/*              options={genderOptions}*/}
      {/*              disabled={true}*/}
      {/*            />*/}
      {/*          )}*/}
      {/*        />*/}
      {/*        {errors.gender && (*/}
      {/*          <Text className="text-red-500 text-sm mt-1">*/}
      {/*            {errors.gender.message}*/}
      {/*          </Text>*/}
      {/*        )}*/}
      {/*      </div>*/}

      {/*      /!* 중성화 여부 *!/*/}
      {/*      <div>*/}
      {/*        <Text size="sm" className="text-gray-600 mb-2">*/}
      {/*          중성화 여부*/}
      {/*        </Text>*/}
      {/*        <Controller*/}
      {/*          name="isNeutered"*/}
      {/*          control={control}*/}
      {/*          render={({ field }) => (*/}
      {/*            <Checkbox*/}
      {/*              label={"중성화 완료"}*/}
      {/*              checked={field.value}*/}
      {/*              onCheckedChange={field.onChange}*/}
      {/*              id="neutered"*/}
      {/*              disabled={true}*/}
      {/*            />*/}
      {/*          )}*/}
      {/*        />*/}
      {/*      </div>*/}

      {/*      /!* 몸무게 *!/*/}
      {/*      <div>*/}
      {/*        <Text size="sm" className="text-gray-600 mb-2">*/}
      {/*          몸무게 (kg)*/}
      {/*        </Text>*/}
      {/*        <Input*/}
      {/*          type="number"*/}
      {/*          step="0.1"*/}
      {/*          min="0"*/}
      {/*          {...register("weight", {*/}
      {/*            min: { value: 0, message: "몸무게는 0 이상이어야 합니다." },*/}
      {/*            valueAsNumber: true,*/}
      {/*          })}*/}
      {/*          className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"*/}
      {/*          placeholder="몸무게를 입력하세요"*/}
      {/*          disabled={true}*/}
      {/*        />*/}
      {/*        {errors.weight && (*/}
      {/*          <Text className="text-red-500 text-sm mt-1">*/}
      {/*            {errors.weight.message}*/}
      {/*          </Text>*/}
      {/*        )}*/}
      {/*      </div>*/}
      {/*    </Card>*/}
      {/*  </div>*/}
      {/*)}*/}
    </div>
  );
};

export default ManagerDetailPetManageTab;
