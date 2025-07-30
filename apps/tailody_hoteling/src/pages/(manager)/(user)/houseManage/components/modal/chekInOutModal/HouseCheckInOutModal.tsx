import { Button, Input, Modal, Select, Text, TextArea } from "@repo/ui";
import React, { ReactNode, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getGroupMemberPets,
  getUserListByGroupId,
  MEMBER_ROLE_ENUM,
} from "@repo/api";
import { Controller, useForm } from "react-hook-form";
import { useAllGroups } from "@/hook/useAllGroups.ts";

export interface UsageDetail {
  label: string;
  value: string;
}

export type USER_FORM_TYPE = {
  id: number;
  petIds: string[];
  name: string;
  userId: string;
  phoneNumber?: string;
  note?: string;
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
  onConfirm: (userData?: USER_FORM_TYPE) => Promise<void> | void;
  userData?: USER_FORM_TYPE;
  productSerialNum: string;
  children?: ReactNode;
  isLoading?: boolean; // 로딩 상태 추가
}

const HouseCheckInOutModal = ({
  open,
  onClose,
  onConfirm,
  title,
  userData,
  productSerialNum,
  children,
  isLoading = false,
}: HouseCheckInOutModalProps) => {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<USER_FORM_TYPE>({
    defaultValues: {
      id: userData?.id || -1,
      petIds: userData?.petIds || [],
      name: userData?.name || "",
      userId: userData?.userId || "",
      phoneNumber: userData?.phoneNumber || "-",
      note: userData?.note || "",
    },
  });

  const { selectedGroup } = useAllGroups();

  const watchedUserId = watch("userId");

  const {
    data: userList,
    refetch: userListRefetch,
    isLoading: isUserListLoading,
  } = useQuery({
    queryKey: ["getUserListByGroupId", selectedGroup],
    queryFn: () =>
      getUserListByGroupId({
        pathParams: {
          groupId: selectedGroup?.id || -1,
        },
        queryParams: {
          role: MEMBER_ROLE_ENUM.CUSTOMER,
        },
      }),
  });

  const userSelectOption = useMemo(() => {
    return (
      userList?.data?.map((item) => ({
        label: item.userName,
        value: item.userId,
      })) || []
    );
  }, [userList]);

  const {
    data: petList,
    refetch: petListRefetch,
    isLoading: isPetListLoading,
  } = useQuery({
    queryKey: ["getGroupMemberPets", watchedUserId, selectedGroup?.id],
    queryFn: () =>
      getGroupMemberPets({
        pathParams: {
          groupId: selectedGroup?.id || -1,
          memberId: watchedUserId || "",
        },
        queryParams: {
          page: 0,
          size: 100,
        },
      }),
    enabled: !!watchedUserId,
  });

  const petSelectOption = useMemo(() => {
    return (
      petList?.data?.content.map((item) => ({
        label: item.name,
        value: item.id,
      })) || []
    );
  }, [petList]);

  // userData가 변경되면 폼 리셋
  useEffect(() => {
    if (userData) {
      reset(userData);
    } else {
      reset({
        id: -1,
        petIds: [],
        name: "",
        userId: "",
        phoneNumber: "",
        note: "",
      });
    }
  }, [userData, reset]);

  // 사용자 선택 시 관련 필드 업데이트
  const handleUserChange = (userId: string) => {
    const user = userList?.data?.find((item) => item.userId === userId);
    if (user) {
      setValue("id", parseInt(userId));
      setValue("userId", userId);
      setValue("name", user.userName);
      setValue("phoneNumber", user.userPhone ? user.userPhone : "");
      setValue("petIds", []); // 사용자 변경 시 반려동물 선택 초기화
    }
  };

  const onSubmit = async (data: USER_FORM_TYPE) => {
    try {
      await onConfirm(data);
    } catch (error) {
      console.error("입실/퇴실 처리 실패:", error);
    }
  };

  const isFormValid = () => {
    if (title.includes("입실")) {
      return watchedUserId && watch("petIds")?.length > 0;
    }
    return true; // 퇴실의 경우 추가 검증 없음
  };

  // 전체 로딩 상태 (외부 로딩 + 폼 제출 로딩)
  const isProcessing = isLoading || isSubmitting;

  return (
    <Modal
      open={open}
      onOpenChange={onClose}
      customSize={true}
      width="40vw"
      height="80vh"
      maxWidth="1200px"
      maxHeight="900px"
      title={title}
      showCloseIcon={false}
      primaryButton={
        <Button
          className="w-full"
          onClick={handleSubmit(onSubmit)}
          disabled={isProcessing || !isFormValid()}
        >
          {isProcessing
            ? "처리중..."
            : title.includes("입실")
              ? "입실"
              : "퇴실"}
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
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="w-full text-left space-y-4 p-4">
          <div>
            <Text variant="label" className="text-md mb-2">
              사용자
            </Text>
            <Controller
              name="userId"
              control={control}
              rules={{
                required: title.includes("입실")
                  ? "사용자를 선택해주세요."
                  : false,
              }}
              render={({ field }) => (
                <Select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={field.value}
                  placeholder={"사용자를 선택해주세요."}
                  onValueChange={handleUserChange}
                  disabled={!!userData || isProcessing || isUserListLoading}
                  options={userSelectOption}
                />
              )}
            />
            {errors.userId && (
              <Text className="text-red-500 text-sm mt-1">
                {errors.userId.message}
              </Text>
            )}
          </div>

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

          <div>
            <Text variant="label" className="text-md mb-2">
              반려동물
            </Text>
            <Controller
              name="petIds"
              control={control}
              rules={{
                validate: (value) => {
                  if (
                    title.includes("입실") &&
                    (!value || value.length === 0)
                  ) {
                    return "반려동물을 선택해주세요.";
                  }
                  return true;
                },
              }}
              render={({ field }) => (
                <Select
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder={"반려동물을 선택해주세요."}
                  value={field.value?.[0] || ""}
                  onValueChange={(petId) => {
                    field.onChange([petId]);
                  }}
                  disabled={
                    !!userData ||
                    !watchedUserId ||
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

          <div>
            <Text variant="label" className="text-md mb-2">
              하우스 시리얼 번호
            </Text>
            <Input
              type="text"
              disabled={true}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={productSerialNum || ""}
            />
          </div>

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
                  disabled={!!userData || isProcessing}
                  onChange={field.onChange}
                  value={field.value || ""}
                  placeholder="특이사항을 입력해 주세요."
                />
              )}
            />
            {errors.note && (
              <Text className="text-red-500 text-sm mt-1">
                {errors.note.message}
              </Text>
            )}
          </div>

          <div>{children}</div>
        </div>
      </form>
    </Modal>
  );
};

export default HouseCheckInOutModal;
