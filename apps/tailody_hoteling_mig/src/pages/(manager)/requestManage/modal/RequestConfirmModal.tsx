import { Button, Input, Modal, Select, Text, TextArea } from "@repo/ui";
import React, { ReactNode, useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAdminPetList, getUserListByGroupId } from "@repo/api";
import { Controller, useForm } from "react-hook-form";
import { useGroups } from "@/hook/useGroups.ts";
import { MEMBER_ROLE_ENUM } from "@repo/api";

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

export interface RequestConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: (userData?: USER_FORM_TYPE) => Promise<void> | void;
  userData?: USER_FORM_TYPE;
  productSerialNum: string;
  children?: ReactNode;
  isLoading?: boolean; // 로딩 상태 추가
}

const RequestConfirmModal = ({
  open,
  onClose,
  onConfirm,
  userData,
  productSerialNum,
  children,
  isLoading = false,
}: RequestConfirmModalProps) => {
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

  const { selectedGroup } = useGroups();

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

  // 전체 로딩 상태 (외부 로딩 + 폼 제출 로딩)
  const isProcessing = isLoading || isSubmitting;

  return (
    <Modal
      open={open}
      onOpenChange={onClose}
      showCloseIcon={false}
      customSize={true}
      width={"40vh"}
      height={"40vh"}
      primaryButton={
        <Button
          className="w-full"
          size={"sm"}
          onClick={handleSubmit(onSubmit)}
          disabled={isProcessing}
        >
          등록
        </Button>
      }
      secondaryButton={
        <Button
          variant="outline"
          className="w-full"
          size={"sm"}
          onClick={onClose}
          disabled={isProcessing}
        >
          취소
        </Button>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="w-full h-full text-left space-y-4 p-4">
          <div className={"border-b border-gray-100"}>
            <Text variant="label" size={"2xl"} className="mb-2">
              고객을 등록하시겠습니까?
            </Text>
          </div>
          <div className="my-2 px-4 text-left flex-1">
            <div className="flex-col flex-1 justify-start items-center">
              <div>
                <Text size="sm" className="text-gray-600">
                  입실시간
                </Text>
              </div>
              <div>
                <Text size="sm" bold>
                  12tl
                </Text>
              </div>
            </div>
            <div className="flex-col flex-1 justify-start items-center">
              <div>
                <Text size="sm" className="text-gray-600">
                  입실시간
                </Text>
              </div>
              <div>
                <Text size="sm" bold>
                  12tl
                </Text>
              </div>
            </div>
          </div>
          <Text variant={"secondary"} size={"sm"}>
            사용 가능한 하우스를 확인해주세요.
          </Text>
        </div>
      </form>
    </Modal>
  );
};

export default RequestConfirmModal;
