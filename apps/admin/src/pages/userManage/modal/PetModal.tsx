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
} from "../../../../../../packages/ui/src";
import { useForm } from "react-hook-form";
import React, { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import FormFieldRenderer from "@/components/FormFieldRenderer.tsx";

export enum BREED_ENUM {
  DOG = "DOG",
  CAT = "CAT",
}

export enum GENDER_ENUM {
  MALE = "MALE",
  FEMALE = "FEMALE",
  NEUTERED = "NEUTERED",
  UNKNOWN = "UNKNOWN",
}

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

const PetModal = ({ type, formData, onClose }: PetRegisterModalProps) => {
  const navigate = useNavigate();

  // 파일 입력을 위한 ref
  const fileInputRef = useRef<HTMLInputElement>(null);
  // 이미지 업로드 상태 관리
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const [isDeletePetModalOpen, setIsDeletePetModalOpen] = useState(false);

  const isModifiedLoading = useMemo(() => {
    return type === "modified" && !formData;
  }, [formData]);

  const { register, setValue, formState, watch, handleSubmit } =
    useForm<PetFormType>({
      mode: "onChange",
      reValidateMode: "onChange",
      defaultValues: { ...formData },
    });

  // const { data: breedList } = useQuery({
  //   queryKey: ["getBreedList", watch("animalType")],
  //   queryFn: () => getBreedList(watch("animalType")),
  //   enabled: !!watch("animalType"),
  // });

  // const { mutateAsync: postRegisterPet, isPending: isRegPending } = useMutation(
  //   {
  //     mutationFn: ({
  //       data,
  //     }: {
  //       data: {
  //         name: string;
  //         birthDate: string;
  //         breedId: number;
  //         weight: number;
  //         gender: GENDER_ENUM;
  //         residence?: {
  //           houseId: number;
  //           checkInDate: string;
  //         };
  //         profileImageUrl?: string;
  //       };
  //     }) => {
  //       return postRegPet({
  //         bodyParams: {
  //           ...data,
  //         },
  //       });
  //     },
  //     onSuccess: () => {
  //       toastMessage({
  //         message: "반려동물이 등록 되었습니다.",
  //         type: "success",
  //       });
  //       onClose();
  //     },
  //   },
  // );

  // const { mutateAsync: putModifiedPet, isPending: isModiPending } = useMutation(
  //   {
  //     mutationFn: ({
  //       petId,
  //       data,
  //     }: {
  //       petId: string;
  //       data: {
  //         name: string;
  //         birthDate: string;
  //         breedId: number;
  //         weight: number;
  //         gender: GENDER_ENUM;
  //         residence?: {
  //           houseId: number;
  //           checkInDate: string;
  //         };
  //         profileImageUrl?: string;
  //       };
  //     }) => {
  //       return putModiPet({
  //         pathParams: { petId },
  //         bodyParams: {
  //           ...data,
  //         },
  //       });
  //     },
  //     onSuccess: () => {
  //       toastMessage({
  //         message: "반려동물 정보가 수정 되었습니다.",
  //         type: "success",
  //       });
  //       onClose();
  //     },
  //   },
  // );

  // const { mutateAsync: deletePetAsync, isPending: isDelPending } = useMutation({
  //   mutationFn: (petId: string) => deletePet(petId),
  //   onSuccess: () => {
  //     toastMessage({
  //       message: "반려동물이 삭제 되었습니다.",
  //       type: "success",
  //     });
  //     navigate("/pets-manage");
  //   },
  // });

  // const isPending = useMemo(() => {
  //   return isRegPending || isModiPending || isDelPending;
  // }, [isRegPending, isModiPending, isDelPending]);

  const isPending = false;

  const onPetSubmit = async (data: PetFormType) => {
    // if (type === "register") {
    //   await postRegisterPet({
    //     data: {
    //       name: data.name,
    //       birthDate: data.birthDate,
    //       gender: data.gender,
    //       weight: data.weight,
    //       profileImageUrl: data.imageUrl,
    //       breedId: Number(data.breedId),
    //     },
    //   });
    // } else {
    //   await putModifiedPet({
    //     petId: data.petId,
    //     data: {
    //       name: data.name,
    //       birthDate: data.birthDate,
    //       gender: data.gender,
    //       weight: data.weight,
    //       profileImageUrl: data.imageUrl,
    //       breedId: Number(data.breedId),
    //     },
    //   });
    // }
  };

  // 이미지 업로드 버튼 클릭 핸들러
  const handleImageButtonClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // 파일 입력 다이얼로그 열기
    fileInputRef.current?.click();
  };

  // 파일 선택 시 핸들러
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];

    // 이미지 파일 타입 체크
    if (!file.type.startsWith("image/")) {
      setUploadError("이미지 파일만 업로드 가능합니다.");
      return;
    }

    // 파일 크기 체크 (5MB 제한)
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("파일 크기는 5MB 이하여야 합니다.");
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    // try {
    //   // 파일 업로드 유틸리티 사용
    //   const result = await uploadFile(file);
    //
    //   if (result.success) {
    //     // 폼 상태에 이미지 URL 저장
    //     setValue("imageUrl", result.fileUrl);
    //     setValue("imageFileName", result.filename);
    //   } else {
    //     setUploadError("이미지 업로드에 실패했습니다.");
    //   }
    // } catch (error) {
    //   console.error("File upload error:", error);
    //   setUploadError("이미지 업로드 중 오류가 발생했습니다.");
    // } finally {
    //   setIsUploading(false);
    //   // 같은 파일을 다시 선택할 수 있도록 value 초기화
    //   if (fileInputRef.current) {
    //     fileInputRef.current.value = "";
    //   }
    // }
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

    {
      label: "중성",
      value: GENDER_ENUM.NEUTERED,
    },
    {
      label: "미확인",
      value: GENDER_ENUM.UNKNOWN,
    },
  ];

  if (isDeletePetModalOpen) {
    return (
      <ConfirmModal
        open={isDeletePetModalOpen}
        onClose={() => setIsDeletePetModalOpen(false)}
        title={"정말 삭제하시겠습니까?"}
        onClickConfirm={async () => {
          // await deletePetAsync(formData?.petId || "");
        }}
      />
    );
  }

  return (
    <div
      className="fixed z-[100] w-full"
      style={{
        left: "calc(50% + 270px)", // 사용자 수정 모달 중앙에서 오른쪽으로 이동
        top: "50%",
        transform: "translateY(-50%)",
      }}
    >
      <div
        className="bg-white rounded-xl p-4 pt-8 shadow-lg w-full overflow-auto max-h-[90vh]"
        style={{
          boxShadow: "0px 4px 24px 0px rgba(0, 0, 0, 0.15)",
        }}
      >
        <div className="flex flex-col items-center gap-6">
          <section className="text-center text-base font-medium leading-snug w-full">
            <h2 className="text-lg font-semibold mb-4">반려동물 등록</h2>
            <div className="flex flex-col gap-4 w-full">
              <form id="petForm" onSubmit={handleSubmit(onPetSubmit)}>
                {isPending && <LoadingComponent fullScreen={true} />}
                <article className="flex flex-1 flex-col items-center justify-between pb-12">
                  <section className="w-full flex flex-col gap-6 self-stretch">
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-col gap-4 text-left">
                        <div className="flex items-end gap-2">
                          <div className="flex-1 flex flex-col gap-2 self-stretch">
                            <Text variant={"label"} className={"text-md"}>
                              이미지
                            </Text>
                            {/* 숨겨진 파일 입력 */}
                            <input
                              type="file"
                              ref={fileInputRef}
                              style={{ display: "none" }}
                              accept="image/*"
                              onChange={handleFileChange}
                            />

                            {/* 이미지 미리보기 또는 빈 카드 */}
                            <Card isLoading={isModifiedLoading}>
                              <CardContent className="text-center py-10 h-[100px] flex items-center justify-center overflow-hidden">
                                {watch("imageUrl") ? (
                                  <img
                                    src={watch("imageUrl")}
                                    alt="반려동물 사진"
                                    className="max-w-full max-h-full object-contain"
                                  />
                                ) : (
                                  <Text
                                    variant={"secondary"}
                                    className={"font-semibold"}
                                  >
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

                            {/* 오류 메시지 표시 */}
                            {uploadError && (
                              <Text className="text-red-500 text-sm mt-1">
                                {uploadError}
                              </Text>
                            )}

                            {/* 이미지 업로드 버튼 */}
                            <Button
                              variant="outline"
                              className={"rounded-md"}
                              size={"sm"}
                              type="button"
                              onClick={handleImageButtonClick}
                              disabled={isUploading}
                              isLoading={isModifiedLoading}
                            >
                              {watch("imageUrl")
                                ? "이미지 변경"
                                : "이미지 업로드"}
                            </Button>
                          </div>
                        </div>

                        <div className="flex items-end gap-2">
                          <div className="flex-1 flex flex-col gap-2 self-stretch">
                            <Text variant={"label"} className={"text-md"}>
                              분류
                            </Text>
                            <FormFieldRenderer
                              title={"분류"}
                              type={"select"}
                              config={{
                                className: "rounded-md",
                                options: animalTypeOptions,
                                placeholder: "분류를 선택해주세요.",
                                ...register("animalType", {
                                  required: "분류는 필수값 입니다.",
                                }),
                                value: watch("animalType"),
                                onValueChange: (value) =>
                                  setValue("animalType", value as BREED_ENUM),
                                isLoading: isModifiedLoading,
                              }}
                            />
                            {/*<Select*/}
                            {/*  className={"rounded-md"}*/}
                            {/*  options={animalTypeOptions}*/}
                            {/*  placeholder={"분류를 선택해주세요."}*/}
                            {/*  {...register("animalType", {*/}
                            {/*    required: "분류는 필수값 입니다.",*/}
                            {/*  })}*/}
                            {/*  value={watch("animalType")}*/}
                            {/*  onValueChange={(value) =>*/}
                            {/*    setValue("animalType", value as BREED_ENUM)*/}
                            {/*  }*/}
                            {/*  isLoading={isModifiedLoading}*/}
                            {/*/>*/}
                          </div>
                        </div>

                        <div className="flex items-end gap-2">
                          <div className="flex-1 flex flex-col gap-2 self-stretch">
                            <Text variant={"label"} className={"text-md"}>
                              품종
                            </Text>
                            <Select
                              className={"rounded-md"}
                              // disabled={!breedList}
                              options={
                                // breedList?.data?.map((item) => {
                                //   return {
                                //     label: item.name,
                                //     value: `${item.id}`,
                                //   };
                                // }) ||
                                [{ label: "데이터가 없습니다.", value: "none" }]
                              }
                              placeholder={"품종을 선택해주세요."}
                              {...register("breedId", {
                                required: "품종은 필수값 입니다.",
                              })}
                              value={watch("breedId")}
                              onValueChange={(value) =>
                                setValue("breedId", value)
                              }
                              isLoading={isModifiedLoading}
                            />
                          </div>
                        </div>

                        <div className="flex items-end gap-2">
                          <div className="flex-1 flex flex-col gap-2 self-stretch">
                            <Text variant={"label"} className={"text-md"}>
                              이름
                            </Text>
                            <Input
                              className={"rounded-md"}
                              placeholder="이름을 입력해 주세요"
                              {...register("name")}
                              isLoading={isModifiedLoading}
                            />
                          </div>
                        </div>

                        <div className="flex items-end gap-2">
                          <div className="flex-1 flex flex-col gap-2 self-stretch">
                            <Text variant={"label"} className={"text-md"}>
                              생일
                            </Text>
                            <DateInput
                              className={"rounded-md"}
                              {...register("birthDate", {
                                required: "생일은 필수값 입니다.",
                              })}
                              placeholder={"생일을 입력해주세요"}
                              value={watch("birthDate")} // value 속성 추가
                              onSelectDate={(date) => {
                                if (date) {
                                  // 날짜를 YYYY-MM-DD 형식으로 변환
                                  const year = date.getFullYear();
                                  const month = String(
                                    date.getMonth() + 1,
                                  ).padStart(2, "0");
                                  const day = String(date.getDate()).padStart(
                                    2,
                                    "0",
                                  );
                                  const formattedDate = `${year}-${month}-${day}`;

                                  setValue("birthDate", formattedDate, {
                                    shouldValidate: true,
                                  });
                                }
                              }}
                              isLoading={isModifiedLoading}
                            />
                          </div>
                        </div>

                        <div className="flex items-end gap-2">
                          <div className="flex-1 flex flex-col gap-2 self-stretch">
                            <Text variant={"label"} className={"text-md"}>
                              성별
                            </Text>
                            <Select
                              className={"rounded-md"}
                              options={genderOptions}
                              placeholder={"성별 선택해주세요."}
                              {...register("gender", {
                                required: "성별 필수값 입니다.",
                              })}
                              value={watch("gender")}
                              onValueChange={(value) =>
                                setValue("gender", value as GENDER_ENUM)
                              }
                              isLoading={isModifiedLoading}
                            />
                          </div>
                        </div>
                        <div className="flex items-end gap-2">
                          <div className="flex-1 flex flex-col gap-2 self-stretch">
                            <Text variant={"label"} className={"text-md"}>
                              몸무게
                            </Text>
                            <Input
                              placeholder="ex) 10"
                              {...register("weight")}
                              isLoading={isModifiedLoading}
                            />
                          </div>
                        </div>

                        {type === "modified" && (
                          <div className="flex items-end gap-2">
                            <div className="flex-1 flex flex-col gap-2 self-stretch">
                              <Text
                                color={"red"}
                                className="text-center text-md text-red-500"
                                onClick={() => setIsDeletePetModalOpen(true)}
                                isLoading={isModifiedLoading}
                              >
                                반려동물 삭제
                              </Text>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </section>
                </article>
              </form>
            </div>
          </section>
          <footer className="w-full flex gap-2">
            <Button
              variant={"outline"}
              className="w-full"
              disabled={isModifiedLoading}
            >
              등록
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
  return (
    <Modal
      open={open}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      primaryButton={
        <Button className="flex-1" onClick={onClickConfirm}>
          확인
        </Button>
      }
      secondaryButton={
        <Button variant="outline" className="flex-1" onClick={onClose}>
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

export default PetModal;
