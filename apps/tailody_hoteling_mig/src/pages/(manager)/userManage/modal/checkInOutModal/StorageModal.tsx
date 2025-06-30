import { Button, Input, LoadingComponent, Select, Text } from "@repo/ui";
import { useForm } from "react-hook-form";
import React, { useEffect, useMemo, useState } from "react";

export interface StorageItem {
  id: string;
  category: string;
  name: string;
  quantity: number;
}

export interface StorageModalProps {
  type?: "register" | "modified";
  formData?: StorageItem | null;
  onClose: () => void;
  onSubmit: (item: StorageItem) => void;
}

type StorageFormType = {
  category: string;
  name: string;
  quantity: number;
};

const StorageModal = ({
  type = "register",
  formData,
  onClose,
  onSubmit,
}: StorageModalProps) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const isModifiedLoading = useMemo(() => {
    return type === "modified" && !formData;
  }, [formData, type]);

  const { register, setValue, watch, handleSubmit, reset } =
    useForm<StorageFormType>({
      mode: "onChange",
      reValidateMode: "onChange",
      defaultValues: {
        category: formData?.category || "",
        name: formData?.name || "",
        quantity: formData?.quantity || 1,
      },
    });

  // formData가 변경될 때 폼 초기화
  useEffect(() => {
    if (formData) {
      reset({
        category: formData.category,
        name: formData.name,
        quantity: formData.quantity,
      });
    } else {
      reset({
        category: "",
        name: "",
        quantity: 1,
      });
    }
  }, [formData, reset]);

  const isPending = false;

  const onStorageSubmit = async (data: StorageFormType) => {
    const storageItem: StorageItem = {
      id: formData?.id || Date.now().toString(),
      category: data.category,
      name: data.name,
      quantity: data.quantity,
    };

    onSubmit(storageItem);
  };

  const categoryOptions = [
    { label: "전체", value: "all" },
    { label: "간식", value: "snack" },
    { label: "장난감", value: "toy" },
    { label: "사료", value: "food" },
    { label: "기타", value: "others" },
  ];

  if (isDeleteModalOpen) {
    return (
      <ConfirmModal
        open={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title={"정말 삭제하시겠습니까?"}
        onClickConfirm={async () => {
          // 삭제 로직 처리
          setIsDeleteModalOpen(false);
          onClose();
        }}
      />
    );
  }

  return (
    <div
      className="fixed z-[100] w-full max-w-md"
      style={{
        left: "calc(20% + 300px)", // HouseCheckInOutModal 중앙에서 오른쪽으로 이동
        top: "35%",
        transform: "translateY(-50%)",
      }}
    >
      <div
        className="bg-white rounded-xl p-6 shadow-lg w-full overflow-auto max-h-[90vh]"
        style={{
          boxShadow: "0px 4px 24px 0px rgba(0, 0, 0, 0.15)",
        }}
      >
        <div className="flex flex-col gap-6">
          <section className="text-center">
            <h2 className="text-lg font-semibold mb-4">
              보관물품 {type === "register" ? "등록" : "수정"}
            </h2>

            <form id="storageForm" onSubmit={handleSubmit(onStorageSubmit)}>
              {isPending && <LoadingComponent fullScreen={true} />}

              <div className="flex flex-col gap-4 text-left">
                <div className="flex flex-col gap-2">
                  <Text variant={"label"} className={"text-md"}>
                    분류
                  </Text>
                  <Select
                    className={"rounded-md"}
                    options={categoryOptions}
                    placeholder={"분류를 선택해주세요."}
                    value={watch("category")}
                    onValueChange={(value) => setValue("category", value)}
                    isLoading={isModifiedLoading}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Text variant={"label"} className={"text-md"}>
                    이름
                  </Text>
                  <Input
                    className={"rounded-md"}
                    placeholder="이름을 입력해주세요."
                    {...register("name", {
                      required: "이름은 필수값입니다.",
                    })}
                    isLoading={isModifiedLoading}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Text variant={"label"} className={"text-md"}>
                    갯수
                  </Text>
                  <Input
                    type="number"
                    className={"rounded-md"}
                    placeholder="ex) 8"
                    {...register("quantity", {
                      required: "갯수는 필수값입니다.",
                      min: { value: 1, message: "1개 이상 입력해주세요." },
                      valueAsNumber: true,
                    })}
                    isLoading={isModifiedLoading}
                  />
                </div>

                {type === "modified" && (
                  <div className="flex justify-center mt-4">
                    <Text
                      className="text-center text-md text-red-500 cursor-pointer hover:underline"
                      onClick={() => setIsDeleteModalOpen(true)}
                    >
                      보관물품 삭제
                    </Text>
                  </div>
                )}
              </div>
            </form>
          </section>

          <footer className="flex gap-2">
            <Button
              size={"sm"}
              className="flex-1"
              disabled={isModifiedLoading}
              onClick={handleSubmit(onStorageSubmit)}
            >
              {type === "register" ? "등록" : "수정"}
            </Button>
            <Button
              size={"sm"}
              variant={"outline"}
              className="flex-1"
              disabled={isModifiedLoading}
              onClick={onClose}
            >
              닫기
            </Button>
          </footer>
        </div>
      </div>
    </div>
  );
};

interface ConfirmModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  onClickConfirm: () => void;
}

const ConfirmModal = ({
  open,
  title,
  onClose,
  onClickConfirm,
}: ConfirmModalProps) => {
  if (!open) return null;

  return (
    <div
      className="fixed z-[110] w-full max-w-sm"
      style={{
        left: "calc(50% + 300px)", // StorageModal과 같은 위치
        top: "50%",
        transform: "translateY(-50%)",
      }}
    >
      <div className="bg-white rounded-xl p-6 shadow-lg w-full">
        <div className="text-center">
          <Text variant="label" className="font-bold mb-4 block">
            {title}
          </Text>
          <div className="flex gap-2 mt-6">
            <Button className="flex-1" onClick={onClickConfirm}>
              확인
            </Button>
            <Button variant="outline" className="flex-1" onClick={onClose}>
              취소
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StorageModal;
