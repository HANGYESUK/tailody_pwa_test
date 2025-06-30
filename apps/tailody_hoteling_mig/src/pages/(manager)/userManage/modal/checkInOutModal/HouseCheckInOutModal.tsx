import { Button, Input, Modal, Option, Select, Text, TextArea } from "@repo/ui";
import React, { ReactNode, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getAdminPetList,
  getHouseUsageDetailByGroupId,
  getNodesByGroupId,
} from "@repo/api";
import { Controller, useForm } from "react-hook-form";
import { useGroups } from "@/hook/useGroups.ts";
import displayDateTime from "@/utils/displayDateTime.ts";
import { calculateDuration } from "@/utils/calculageDuration.ts";

export interface UsageDetail {
  label: string;
  value: string;
}

export type CHECKINOUT_FORM_TYPE = {
  id?: string;
  petIds?: string[];
  name?: string | null;
  userId?: string;
  phoneNumber?: string | null;
  note?: string;
  houseId?: number;
  usageId?: number;
};

export interface StorageItem {
  id: string;
  category: string;
  name: string;
  quantity: number;
}

export interface HouseCheckInOutModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  onConfirm: (checkinoutData?: CHECKINOUT_FORM_TYPE) => Promise<void> | void;
  userData?: CHECKINOUT_FORM_TYPE;
  children?: ReactNode;
  isLoading?: boolean;
}

const HouseCheckInOutModal = ({
  open,
  onClose,
  onConfirm,
  title,
  userData,
  isLoading = false,
}: HouseCheckInOutModalProps) => {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<CHECKINOUT_FORM_TYPE>({
    defaultValues: {
      id: "",
      petIds: [],
      name: "",
      userId: "",
      phoneNumber: "",
      note: "",
      houseId: -1,
      usageId: -1,
    },
  });

  const { selectedGroup } = useGroups();

  // 입실/퇴실 모드 구분
  const isCheckinMode = title.includes("입실");
  const isCheckoutMode = title.includes("퇴실");

  // 하우스 목록 조회 (입실 모드에서만)
  const { data: houseList, isLoading: isHouseListLoading } = useQuery({
    queryKey: ["getNodesByGroupId", selectedGroup?.id, isCheckinMode],
    queryFn: () => {
      if (selectedGroup?.id) {
        return getNodesByGroupId({
          pathParams: { groupId: selectedGroup.id },
        });
      }
    },
    enabled: !!selectedGroup?.id, // 입실 모드에서만 실행
  });

  // 사용 내역 상세 조회 (퇴실 모드에서만)
  const { data: usageDetail, isLoading: isUsageDetailLoading } = useQuery({
    queryKey: [
      "getHouseUsageDetailByGroupId",
      selectedGroup?.id,
      userData?.usageId,
    ],
    queryFn: () => {
      if (!userData?.usageId || !selectedGroup?.id) {
        return Promise.resolve(null);
      }
      return getHouseUsageDetailByGroupId({
        pathParams: { usageId: userData.usageId || -1 },
        queryParams: { groupId: selectedGroup.id },
      });
    },
    enabled: !!selectedGroup?.id && !!userData?.usageId && isCheckoutMode, // 퇴실 모드에서만 실행
  });

  // 하우스 선택 옵션 (입실 모드에서만 사용)
  const houseSelectOption = useMemo(() => {
    if (!houseList?.data) return [];

    if (isCheckinMode) {
      return houseList.data
        .filter((item) => !!item.house && item.usageInfo === null)
        .map((house) => ({
          label: house.name,
          value: house.house.id.toString(),
        }));
    }

    return houseList.data
      .filter((item) => !!item.house)
      .map((house) => ({
        label: house.name,
        value: house.house.id.toString(),
      }));
  }, [houseList, isCheckinMode]);

  const watchedUserId = watch("userId");

  // 반려동물 목록 조회
  const { data: petList, isLoading: isPetListLoading } = useQuery({
    queryKey: ["getAdminPetList", watchedUserId],
    queryFn: () =>
      getAdminPetList({
        queryParams: {
          ownerId: watchedUserId || "",
          page: 0,
          size: 100,
        },
      }),
    enabled: !!watchedUserId,
  });

  // 반려동물 선택 옵션
  const petSelectOption = useMemo(() => {
    return (
      petList?.data?.content.map((item) => ({
        label: item.name,
        value: item.id,
      })) || []
    );
  }, [petList]);

  // userData 변경 시 폼 초기화
  useEffect(() => {
    if (userData) {
      reset({
        id: userData.id || "",
        petIds: userData.petIds || [],
        name: userData.name || "",
        userId: userData.userId || "",
        phoneNumber: userData.phoneNumber || "",
        note: userData.note || "",
        houseId: userData.houseId || -1,
        usageId: userData.usageId || -1,
      });
    }
  }, [userData, reset]);

  useEffect(() => {
    if (usageDetail && usageDetail.data && usageDetail.data.house) {
      setValue("houseId", usageDetail?.data?.house?.id);
    }
  }, [usageDetail]);

  // 그룹 변경 시 하우스 선택 초기화 (입실 모드에서만)
  useEffect(() => {
    if (selectedGroup?.id && isCheckinMode) {
      setValue("houseId", -1);
    }
  }, [selectedGroup?.id, setValue, isCheckinMode]);

  // 퇴실 모드에서 사용 내역 정보 설정
  useEffect(() => {
    if (usageDetail?.data && isCheckoutMode) {
      setValue("houseId", usageDetail.data.house?.id || -1);
      setValue("name", usageDetail.data.user.name);
      setValue("id", usageDetail.data.id.toString());
      setValue("phoneNumber", usageDetail.data.user.phoneNumber);
      setValue("userId", usageDetail.data.user.id);
      setValue("petIds", [usageDetail.data.pet.id]);
      setValue("note", usageDetail.data.note || "");
    }
  }, [usageDetail, setValue, isCheckoutMode]);

  // 하우스 선택 처리 (입실 모드에서만)
  const handleNodeChange = (houseIdString: string) => {
    if (isCheckinMode) {
      setValue("houseId", parseInt(houseIdString));
      console.log("Selected nodeId:", houseIdString);
    }
  };

  const onSubmit = async (data: CHECKINOUT_FORM_TYPE) => {
    try {
      console.log("Submitting form data:", data);
      await onConfirm(data);
    } catch (error) {
      console.error("입실/퇴실 처리 실패:", error);
    }
  };

  // 폼 유효성 검증
  // const isFormValid = () => {
  //   if (isCheckinMode) {
  //     const userId = watch("userId");
  //     const petIds = watch("petIds");
  //     const houseId = watch("houseId");
  //     return !!(userId && petIds?.length > 0 && houseId);
  //   }
  //   return true; // 퇴실의 경우 추가 검증 없음
  // };

  // 전체 로딩 상태
  const isProcessing =
    isLoading ||
    isSubmitting ||
    (isCheckinMode && isHouseListLoading) ||
    (isCheckoutMode && isUsageDetailLoading);

  console.log('watch("houseId")', watch("houseId"));
  console.log("houseSelectOption", houseSelectOption);

  return (
    <Modal
      open={open}
      onOpenChange={onClose}
      title={title}
      showCloseIcon={false}
      customSize={true}
      width={"60vh"}
      height={"80vh"}
      primaryButton={
        <Button
          className="w-full"
          onClick={handleSubmit(onSubmit)}
          disabled={isProcessing || !isValid}
        >
          {isProcessing ? "처리중..." : isCheckinMode ? "입실" : "퇴실"}
        </Button>
      }
      secondaryButton={
        <Button
          variant="outline"
          className="w-full"
          onClick={onClose}
          disabled={isProcessing}
        >
          취소
        </Button>
      }
    >
      <div className="w-full text-left space-y-4 p-4">
        {/* 하우스 선택 */}
        <div>
          <Text variant="label" className="text-md mb-2">
            하우스 선택
          </Text>
          <Controller
            name="houseId"
            control={control}
            rules={{
              validate: (value) => {
                if (isCheckinMode && !value) {
                  return "하우스는 필수값 입니다.";
                }
                return true;
              },
            }}
            render={() => (
              <Select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={watch("houseId")?.toString()}
                placeholder={
                  houseSelectOption.length > 0
                    ? "하우스를 선택해주세요."
                    : "사용 가능한 하우스가 없습니다."
                }
                onValueChange={handleNodeChange}
                disabled={
                  isCheckoutMode || // 퇴실 모드에서는 항상 비활성화
                  isProcessing ||
                  (isCheckinMode &&
                    (isHouseListLoading || houseSelectOption.length === 0))
                }
                options={houseSelectOption as Option[]}
              />
            )}
          />
          {errors.houseId && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.houseId.message}
            </Text>
          )}
        </div>

        {/* 이름 */}
        <div>
          <Text variant="label" className="text-md mb-2">
            이름
          </Text>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                disabled={true}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={field.value || ""}
              />
            )}
          />
        </div>

        {/* 휴대전화 */}
        <div>
          <Text variant="label" className="text-md mb-2">
            휴대전화
          </Text>
          <Controller
            name="phoneNumber"
            control={control}
            render={({ field }) => (
              <Input
                type="text"
                disabled={true}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={field.value || ""}
              />
            )}
          />
        </div>

        {/* 반려동물 */}
        <div>
          <Text variant="label" className="text-md mb-2">
            반려동물
          </Text>
          <Controller
            name="petIds"
            control={control}
            rules={{
              validate: (value) => {
                if (isCheckinMode && (!value || value.length === 0)) {
                  return "반려동물을 선택해주세요.";
                }
                return true;
              },
            }}
            render={({ field }) => (
              <Select
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={
                  isCheckoutMode
                    ? "퇴실할 반려동물"
                    : "반려동물을 선택해주세요."
                }
                value={field.value?.[0] || ""}
                onValueChange={(petId) => {
                  if (isCheckinMode) {
                    field.onChange([petId]);
                  }
                }}
                disabled={
                  isCheckoutMode || // 퇴실 모드에서는 비활성화
                  petSelectOption.length === 0 ||
                  isProcessing ||
                  isPetListLoading
                }
                options={petSelectOption}
              />
            )}
          />
          {errors.petIds && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.petIds.message}
            </Text>
          )}
        </div>

        {/* 특이사항 */}
        <div>
          <Text variant="label" className="text-md mb-2">
            특이사항
          </Text>
          <Controller
            name="note"
            control={control}
            rules={{
              maxLength: {
                value: 255,
                message: "255자 이하로 입력해주세요.",
              },
            }}
            render={({ field }) => (
              <TextArea
                maxLength={255}
                className="h-20"
                disabled={isCheckoutMode || isProcessing} // 퇴실 모드에서는 비활성화
                onChange={field.onChange}
                value={field.value || ""}
                placeholder={
                  isCheckoutMode
                    ? "입실 시 작성된 특이사항"
                    : "특이사항을 입력해 주세요."
                }
              />
            )}
          />
          {errors.note && (
            <Text className="text-red-500 text-sm mt-1">
              {errors.note.message}
            </Text>
          )}
        </div>

        {/* 사용 내역 (퇴실 모드에서만 표시) */}
        {isCheckoutMode && userData?.usageId && (
          <div>
            <Text variant="label" className="text-md mb-2">
              사용 내역
            </Text>
            <div className="w-full border-t border-neutral-200 pt-2">
              <div className="flex justify-between py-2">
                <Text className="text-neutral-400">입실시</Text>
                <Text>
                  {displayDateTime(usageDetail?.data?.checkInTime || "")}
                </Text>
              </div>
              <div className="flex justify-between py-2">
                <Text className="text-neutral-400">사용시간</Text>
                <Text>
                  {calculateDuration(usageDetail?.data?.checkInTime || "")}
                </Text>
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};

export default HouseCheckInOutModal;
