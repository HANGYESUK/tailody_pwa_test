// CustomerPetForm.tsx
import {
  Button,
  Card,
  CardContent,
  DateInput,
  Input,
  LoadingComponent,
  Modal,
  Select,
  Text,
  toastMessage,
  RadioGroup,
  RadioGroupItem,
} from "@repo/ui";
import { useForm } from "react-hook-form";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import useHeader from "@/hook/useHeader.ts";
import { deletePet, getBreedList, postRegPet, putModiPet } from "@repo/api";
import { BREED_ENUM, GENDER_ENUM, uploadFile } from "@repo/api";
import { ChevronRight } from "lucide-react";
import PetSocialityForm from "@/pages/(customer)/user/pet-manage-mig/components/PetSocialityForm.tsx";
import PetHealthForm from "@/pages/(customer)/user/pet-manage-mig/components/PetHealthForm.tsx";

export interface PetRegisterModalProps {
  type?: "register" | "modified";
  formData?: PetFormType;
  onClose: () => void;
}

export type PetFormType = {
  petId: string;
  animalType: BREED_ENUM;
  breedId: string;
  name: string;
  birthDate: string;
  gender: GENDER_ENUM;
  weight: number;
  imageUrl: string;
  imageFileName: string;
};

export interface SocialityData {
  stress: string[];
  sounds: string[];
  behaviors: string[];
}

const CustomerPetForm = ({
  type,
  formData,
  onClose,
}: PetRegisterModalProps) => {
  const navigate = useNavigate();

  // 파일 입력을 위한 ref
  const fileInputRef = useRef<HTMLInputElement>(null);
  // 이미지 업로드 상태 관리
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const [isDeletePetModalOpen, setIsDeletePetModalOpen] = useState(false);
  const [showSocialityForm, setShowSocialityForm] = useState(false);
  const [showHealthForm, setShowHealthForm] = useState(false);
  const [socialityData, setSocialityData] = useState<SocialityData>({
    stress: [],
    sounds: [],
    behaviors: [],
  });

  useHeader({
    showBack: true,
    title: showSocialityForm
      ? "사회성 / 성향"
      : showHealthForm
        ? "건강정보"
        : type === "register"
          ? "반려동물 등록"
          : "반려동물 수정",
    onBack: showSocialityForm
      ? () => setShowSocialityForm(false)
      : showHealthForm
        ? () => setShowHealthForm(false)
        : onClose,
  });

  const isModifiedLoading = useMemo(() => {
    return type === "modified" && !formData;
  }, [formData, type]);

  const { register, setValue, formState, watch, handleSubmit } =
    useForm<PetFormType>({
      mode: "onChange",
      reValidateMode: "onChange",
      defaultValues: { ...formData },
    });

  const { data: breedList } = useQuery({
    queryKey: ["getBreedList", watch("animalType")],
    queryFn: () => getBreedList(watch("animalType")),
    enabled: !!watch("animalType"),
  });

  const { mutateAsync: postRegisterPet, isPending: isRegPending } = useMutation(
    {
      mutationFn: ({
        data,
      }: {
        data: {
          name: string;
          birthDate: string;
          breedId: number;
          weight: number;
          gender: GENDER_ENUM;
          residence?: {
            houseId: number;
            checkInDate: string;
          };
          profileImageUrl?: string;
        };
      }) => {
        return postRegPet({
          bodyParams: {
            ...data,
          },
        });
      },
      onSuccess: (data) => {
        if (!data.success && data.message) {
          toastMessage({
            message: `${data.message}`,
            type: "error",
          });
        } else {
          toastMessage({
            message: "반려동물이 등록 되었습니다.",
            type: "success",
          });
          onClose();
        }
      },
    },
  );

  const { mutateAsync: putModifiedPet, isPending: isModiPending } = useMutation(
    {
      mutationFn: ({
        petId,
        data,
      }: {
        petId: string;
        data: {
          name: string;
          birthDate: string;
          breedId: number;
          weight: number;
          gender: GENDER_ENUM;
          residence?: {
            houseId: number;
            checkInDate: string;
          };
          profileImageUrl?: string;
        };
      }) => {
        return putModiPet({
          pathParams: { petId },
          bodyParams: {
            ...data,
          },
        });
      },
      onSuccess: () => {
        toastMessage({
          message: "반려동물 정보가 수정 되었습니다.",
          type: "success",
        });
        onClose();
      },
    },
  );

  const { mutateAsync: deletePetAsync, isPending: isDelPending } = useMutation({
    mutationFn: (petId: string) => deletePet(petId),
    onSuccess: () => {
      toastMessage({
        message: "반려동물이 삭제 되었습니다.",
        type: "success",
      });
      navigate("/customer/pets-manage", { replace: true });
    },
  });

  const isPending = useMemo(() => {
    return isRegPending || isModiPending || isDelPending;
  }, [isRegPending, isModiPending, isDelPending]);

  const onPetSubmit = async (data: PetFormType) => {
    if (type === "register") {
      await postRegisterPet({
        data: {
          name: data.name,
          birthDate: data.birthDate,
          gender: data.gender,
          weight: data.weight,
          profileImageUrl: data.imageUrl,
          breedId: Number(data.breedId),
        },
      });
    } else {
      await putModifiedPet({
        petId: data.petId,
        data: {
          name: data.name,
          birthDate: data.birthDate,
          gender: data.gender,
          weight: data.weight,
          profileImageUrl: data.imageUrl,
          breedId: Number(data.breedId),
        },
      });
    }
  };

  // 이미지 업로드 버튼 클릭 핸들러
  const handleImageButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    fileInputRef.current?.click();
  };

  // 파일 선택 시 핸들러
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];

    if (!file.type.startsWith("image/")) {
      setUploadError("이미지 파일만 업로드 가능합니다.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError("파일 크기는 5MB 이하여야 합니다.");
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    try {
      const result = await uploadFile(file);

      if (result.success) {
        setValue("imageUrl", result.fileUrl);
        setValue("imageFileName", result.filename);
      } else {
        setUploadError("이미지 업로드에 실패했습니다.");
      }
    } catch (error) {
      console.error("File upload error:", error);
      setUploadError("이미지 업로드 중 오류가 발생했습니다.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const animalTypeOptions = [
    {
      label: "고양이",
      value: BREED_ENUM.CAT,
    },
    {
      label: "강아지",
      value: BREED_ENUM.DOG,
    },
  ];

  const genderOptions: {
    label: string;
    value: GENDER_ENUM;
  }[] = [
    {
      label: "남자",
      value: GENDER_ENUM.MALE,
    },
    {
      label: "여자",
      value: GENDER_ENUM.FEMALE,
    },
  ];

  const neuteringOptions: {
    label: string;
    value: GENDER_ENUM;
  }[] = [
    {
      label: "중성",
      value: GENDER_ENUM.NEUTERED,
    },
    {
      label: "미확인",
      value: GENDER_ENUM.UNKNOWN,
    },
  ];

  // 사회성/성향 데이터 저장 핸들러
  const handleSocialitySubmit = (data: SocialityData) => {
    setSocialityData(data);
    setShowSocialityForm(false);
    toastMessage({
      message: "사회성/성향 정보가 저장되었습니다.",
      type: "success",
    });
  };

  // 건강정보 데이터 저장 핸들러
  const handleHealthSubmit = (data: SocialityData) => {
    setSocialityData(data);
    setShowHealthForm(false);
    toastMessage({
      message: "건강정보가 저장되었습니다.",
      type: "success",
    });
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth", // 부드럽게 이동 (원하지 않으면 제거)
    });
  }, [showSocialityForm, showHealthForm]);

  if (showSocialityForm) {
    return (
      <PetSocialityForm
        onSubmit={handleSocialitySubmit}
        onBack={() => setShowSocialityForm(false)}
        initialData={socialityData}
      />
    );
  }

  if (showHealthForm) {
    return (
      <PetHealthForm
        onSubmit={handleHealthSubmit}
        onBack={() => setShowHealthForm(false)}
        initialData={socialityData}
      />
    );
  }

  if (isDeletePetModalOpen) {
    return (
      <ConfirmModal
        open={isDeletePetModalOpen}
        onClose={() => setIsDeletePetModalOpen(false)}
        title={"정말 삭제하시겠습니까?"}
        onClickConfirm={async () => {
          await deletePetAsync(formData?.petId || "");
        }}
      />
    );
  }

  return (
    <form id="petForm" onSubmit={handleSubmit(onPetSubmit)}>
      {isPending && <LoadingComponent fullScreen={true} />}
      <article className="flex flex-1 flex-col items-center justify-between pb-20">
        <section className="w-full flex flex-col gap-6 self-stretch text-left">
          <div className="flex flex-col gap-2 mb-4">
            <div className="flex flex-col gap-4">
              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>이미지</Text>
                  <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: "none" }}
                    accept="image/*"
                    onChange={handleFileChange}
                  />

                  <Card isLoading={isModifiedLoading}>
                    <CardContent className="text-center py-10 h-[200px] flex items-center justify-center overflow-hidden">
                      {watch("imageUrl") ? (
                        <img
                          src={watch("imageUrl")}
                          alt="반려동물 사진"
                          className="max-w-full max-h-full object-contain"
                        />
                      ) : (
                        <Text variant={"secondary"} className={"font-semibold"}>
                          이미지가 없습니다.
                        </Text>
                      )}
                      {isUploading && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <Text>업로드 중...</Text>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {uploadError && (
                    <Text className="text-red-500 text-sm mt-1">
                      {uploadError}
                    </Text>
                  )}

                  <Button
                    variant="outline"
                    size={"sm"}
                    type="button"
                    onClick={handleImageButtonClick}
                    disabled={isUploading}
                    isLoading={isModifiedLoading}
                    aria-label={
                      watch("imageUrl")
                        ? "이미지 변경하기"
                        : "이미지 업로드하기"
                    }
                  >
                    {watch("imageUrl") ? "이미지 변경" : "이미지 업로드"}
                  </Button>
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>종류</Text>
                  <Select
                    options={animalTypeOptions}
                    placeholder={"분류를 선택해주세요."}
                    {...register("animalType", {
                      required: "분류는 필수값 입니다.",
                    })}
                    value={watch("animalType")}
                    onValueChange={(value) =>
                      setValue("animalType", value as BREED_ENUM)
                    }
                    isLoading={isModifiedLoading}
                    aria-label="반려동물 분류 선택"
                  />
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>품종</Text>
                  <Select
                    disabled={!breedList}
                    options={
                      breedList?.data?.map((item) => {
                        return {
                          label: item.name,
                          value: `${item.id}`,
                        };
                      }) || [{ label: "데이터가 없습니다.", value: "none" }]
                    }
                    placeholder={
                      breedList
                        ? "품종을 선택해주세요."
                        : "분류를 먼저 선택해 주세요"
                    }
                    {...register("breedId", {
                      required: "품종은 필수값 입니다.",
                    })}
                    value={watch("breedId")}
                    onValueChange={(value) => setValue("breedId", value)}
                    isLoading={isModifiedLoading}
                    aria-label="반려동물 품종 선택"
                  />
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>이름</Text>
                  <Input
                    placeholder="이름을 입력해 주세요"
                    {...register("name")}
                    isLoading={isModifiedLoading}
                    aria-label="반려동물 이름 입력"
                  />
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>생년월일</Text>
                  <DateInput
                    {...register("birthDate", {
                      required: "생일은 필수값 입니다.",
                    })}
                    placeholder={"생일을 입력해주세요"}
                    value={watch("birthDate")}
                    onSelectDate={(date) => {
                      if (date) {
                        const year = date.getFullYear();
                        const month = String(date.getMonth() + 1).padStart(
                          2,
                          "0",
                        );
                        const day = String(date.getDate()).padStart(2, "0");
                        const formattedDate = `${year}-${month}-${day}`;

                        setValue("birthDate", formattedDate, {
                          shouldValidate: true,
                        });
                      }
                    }}
                    isLoading={isModifiedLoading}
                    aria-label="반려동물 생년월일 선택"
                  />
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>성별</Text>
                  <RadioGroup
                    variant={"cards"}
                    defaultValue={watch("gender")}
                    {...register("gender", {
                      required: "성별 필수값 입니다.",
                    })}
                  >
                    {genderOptions.map((item) => {
                      return (
                        <RadioGroupItem
                          variant="card"
                          value={item.value}
                          label={item.label}
                        />
                      );
                    })}
                  </RadioGroup>
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>중성화</Text>
                  <RadioGroup
                    variant={"cards"}
                    defaultValue={watch("gender")}
                    {...register("gender", {
                      required: "중성화는 필수값 입니다.",
                    })}
                  >
                    {neuteringOptions.map((item) => {
                      return (
                        <RadioGroupItem
                          variant="card"
                          value={item.value}
                          label={item.label}
                        />
                      );
                    })}
                  </RadioGroup>
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>몸무게</Text>
                  <Input
                    placeholder="ex) 10"
                    type="number"
                    {...register("weight")}
                    isLoading={isModifiedLoading}
                    aria-label="반려동물 몸무게 입력"
                  />
                </div>
              </div>

              {/* 추가정보 버튼 */}
              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>추가정보</Text>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex items-center justify-between p-4 h-auto border-neutral-100"
                      onClick={() => setShowSocialityForm(true)}
                      isLoading={isModifiedLoading}
                      aria-label="사회성 성향 입력하기"
                    >
                      <div className="flex flex-col items-start">
                        <Text size="sm" className="font-semibold text-gray-900">
                          사회성 / 성향
                        </Text>
                        <Text size="xs" className="text-green-600">
                          {socialityData.stress.length > 0 ||
                          socialityData.sounds.length > 0 ||
                          socialityData.behaviors.length > 0
                            ? "입력완료"
                            : "미입력"}
                        </Text>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      className="flex items-center justify-between p-4 h-auto border-neutral-100"
                      onClick={() => setShowHealthForm(true)}
                      isLoading={isModifiedLoading}
                      aria-label="건강정보 입력하기"
                    >
                      <div className="flex flex-col items-start">
                        <Text size="sm" className="font-semibold text-gray-900">
                          건강정보
                        </Text>
                        <Text size="xs" className="text-red-600">
                          미입력
                        </Text>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </Button>
                  </div>
                </div>
              </div>

              {type === "modified" && (
                <div className="flex items-end gap-2">
                  <div className="flex-1 flex flex-col gap-2 self-stretch">
                    <Button
                      type="button"
                      variant="ghost"
                      className="text-red-500 hover:text-red-600"
                      onClick={() => setIsDeletePetModalOpen(true)}
                      isLoading={isModifiedLoading}
                      aria-label="반려동물 삭제하기"
                    >
                      반려동물 삭제
                    </Button>
                  </div>
                </div>
              )}

              {!isModifiedLoading && (
                <div className="fixed bottom-0 left-0 right-0 p-4 max-w-md mx-auto">
                  <Button
                    form={"petForm"}
                    size={"lg"}
                    disabled={!formState.isValid}
                    type="submit"
                    aria-label={
                      type === "register"
                        ? "반려동물 추가하기"
                        : "반려동물 정보 수정하기"
                    }
                  >
                    {type === "register" ? "저장" : "다음"}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>
      </article>
    </form>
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
  return (
    <Modal
      open={open}
      onOpenChange={() => {
        if (!open) onClose();
      }}
      primaryButton={
        <Button
          className="flex-1"
          onClick={onClickConfirm}
          aria-label="삭제 확인"
        >
          확인
        </Button>
      }
      secondaryButton={
        <Button
          variant="outline"
          className="flex-1"
          onClick={onClose}
          aria-label="삭제 취소"
        >
          취소
        </Button>
      }
      footerClassName={"flex flex-col justify-center"}
    >
      <div className="w-full">
        <Text variant="label" className="font-bold mb-4 block text-left">
          {title}
        </Text>
      </div>
    </Modal>
  );
};

export default CustomerPetForm;
