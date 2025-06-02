import { Button, Input, Modal, Text } from "@repo/ui";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

export type HOUSE_FORM_TYPE = {
  serialNumber: string;
  name: string;
  groupId: number;
};

export interface HouseProductModalProps {
  mode?: "edit" | "register";
  open: boolean;
  onClose: () => void;
  onSubmit: (data: HOUSE_FORM_TYPE) => void;
  onDelete?: () => void;
  title: string;
  houseFormData?: HOUSE_FORM_TYPE;
  groupId?: number;
  isLoading?: boolean;
}

const HouseProductModal = ({
  mode = "register",
  open,
  onClose,
  onSubmit,
  onDelete,
  title,
  houseFormData,
  groupId,
}: HouseProductModalProps) => {
  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid },
  } = useForm<HOUSE_FORM_TYPE>({
    defaultValues: {
      serialNumber: "",
      name: "",
      groupId: -1,
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (houseFormData) {
      reset(houseFormData);
    } else {
      reset({
        serialNumber: "",
        name: "",
        groupId: groupId,
      });
    }
  }, [houseFormData, reset]);

  // 모달이 닫힐 때 폼 리셋
  useEffect(() => {
    if (!open) {
      reset({
        serialNumber: "",
        name: "",
        groupId: groupId,
      });
    }
  }, [open, reset]);

  // 폼 제출 핸들러
  const onFormSubmit = (data: HOUSE_FORM_TYPE) => {
    onSubmit(data);
    onClose();
  };

  // 취소 핸들러
  const handleCancel = () => {
    reset();
    onClose();
  };

  // 현재 폼 값들 감시
  const formValues = watch();

  // 저장 버튼 활성화 조건
  const isSaveDisabled =
    !formValues.serialNumber || !formValues.name || !isValid;

  return (
    <Modal
      open={open}
      onOpenChange={handleCancel}
      title={title}
      showCloseIcon={false}
      customSize={true}
      width="30vw"
      height="50vh"
      maxWidth="1200px"
      maxHeight="900px"
      primaryButton={
        <Button
          className="w-full"
          onClick={handleSubmit(onFormSubmit)}
          disabled={isSaveDisabled}
        >
          저장
        </Button>
      }
      secondaryButton={
        <Button variant="outline" className="w-full" onClick={handleCancel}>
          취소
        </Button>
      }
    >
      <form onSubmit={handleSubmit(onFormSubmit)}>
        <div className="flex flex-col gap-4 w-full text-left px-6">
          <div className="flex flex-col gap-2">
            <Text variant="label" className="text-md">
              시리얼 번호
            </Text>
            <Controller
              name="serialNumber"
              control={control}
              rules={{
                required: "시리얼 번호는 필수입니다",
                minLength: {
                  value: 3,
                  message: "시리얼 번호는 최소 3자 이상이어야 합니다",
                },
                pattern: {
                  value: /^[A-Za-z0-9]+$/,
                  message: "시리얼 번호는 영문자와 숫자만 입력 가능합니다",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  disabled={mode === "edit"}
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="시리얼 번호를 입력하세요"
                />
              )}
            />
            {errors.serialNumber && (
              <Text size="sm" className="text-red-500">
                {errors.serialNumber.message}
              </Text>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <Text variant="label" className="text-md">
              하우스 이름
            </Text>
            <Controller
              name="name"
              control={control}
              rules={{
                required: "하우스 이름은 필수입니다",
                minLength: {
                  value: 2,
                  message: "하우스 이름은 최소 2자 이상이어야 합니다",
                },
                maxLength: {
                  value: 50,
                  message: "하우스 이름은 최대 50자까지 입력 가능합니다",
                },
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="하우스 이름을 입력하세요"
                />
              )}
            />
            {errors.name && (
              <Text size="sm" className="text-red-500">
                {errors.name.message}
              </Text>
            )}
          </div>
          {onDelete && (
            <div
              className="flex flex-col gap-2 mt-4 text-center"
              onClick={onDelete}
            >
              <Text className="text-danger-500" bold>
                삭제하기
              </Text>
            </div>
          )}
        </div>
      </form>
    </Modal>
  );
};

export default HouseProductModal;
