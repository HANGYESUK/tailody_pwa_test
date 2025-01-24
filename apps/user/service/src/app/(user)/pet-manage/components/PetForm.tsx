import useHeaderUpdate from "@/hook/useHeaderUpdate";
import React, { useState } from "react";
import {
  Button,
  Card,
  CardContent,
  DateInput,
  Input,
  Select,
  Text,
} from "@repo/ui";
import { useForm } from "react-hook-form";
import useBottomNavUpdate from "@/hook/useBottomNavUpdate";

export interface PetRegisterModalProps {
  type: "register" | "modified";
  formData?: PetFormType;
  onClose: () => void;
}

export type PetFormType = {
  animalType: string;
  raceType: string;
  name: string;
  birthDate: string;
  gender: string;
  weight: number;
};

const PetForm = ({ type, formData, onClose }: PetRegisterModalProps) => {
  useHeaderUpdate({
    showBack: true,
    title: type === "register" ? "반려동물 등록" : "반려동물 수정",
    handleBack: onClose,
  });

  useBottomNavUpdate({
    isShow: false,
  });

  const {
    register,
    setValue,
    formState: { isValid },
    watch,
  } = useForm<PetFormType>({
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: { ...formData },
  });

  console.log("formData", watch());

  // const handleChange = async (field: keyof PetFormType) => {
  //   await trigger(field);
  // };

  const [animalType, setAnimalType] = useState<
    {
      label: string;
      value: string;
    }[]
  >([
    {
      label: "고양이",
      value: "cat",
    },
    {
      label: "강아지",
      value: "dog",
    },
  ]);

  const [raceType, setRaceType] = useState<
    {
      label: string;
      value: string;
    }[]
  >([
    {
      label: "골든 리트리버",
      value: "골든 리트리버",
    },
    {
      label: "포메라니안",
      value: "포메라니안",
    },
    {
      label: "비숑",
      value: "비숑",
    },
  ]);

  const [genderType, setGenderType] = useState<
    {
      label: string;
      value: string;
    }[]
  >([
    {
      label: "남성",
      value: "남성",
    },
    {
      label: "여성",
      value: "여성",
    },

    {
      label: "중성",
      value: "중성",
    },
  ]);

  return (
    <form id="petForm">
      <article className="flex flex-1 flex-col items-center justify-between">
        <section className="flex flex-col gap-6 self-stretch">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-4">
              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>이메일(아이디)</Text>
                  <Card>
                    <CardContent className="text-center py-10 h-[100px]">
                      <Text variant={"secondary"} className={"font-semibold"}>
                        이미지가 없습니다.
                      </Text>
                    </CardContent>
                  </Card>
                  <Button
                    variant="outline"
                    size={"sm"}
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    이미지 업로드
                  </Button>
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>분류</Text>
                  <Select
                    options={animalType}
                    placeholder={"분류를 선택해주세요."}
                    {...register("animalType", {
                      required: "분류는 필수값 입니다.",
                    })}
                    value={watch("animalType")}
                    onValueChange={(value) => setValue("animalType", value)}
                  />
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>품종</Text>
                  <Select
                    options={raceType}
                    placeholder={"품종을 선택해주세요."}
                    {...register("raceType", {
                      required: "품종은 필수값 입니다.",
                    })}
                    value={watch("raceType")}
                    onValueChange={(value) => setValue("raceType", value)}
                  />
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>이름</Text>
                  <Input
                    placeholder="이름을 입력해 주세요"
                    {...register("name", {
                      required: "이름은 필수값 입니다.",
                    })}
                  />
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>생일</Text>
                  <DateInput
                    placeholder={"2025.01.23"}
                    {...register("birthDate", {
                      required: "생일은 필수값 입니다.",
                    })}
                    onSelectDate={(date) => setValue("birthDate", String(date))}
                  />
                </div>
              </div>

              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>성별</Text>
                  <Select
                    options={genderType}
                    placeholder={"성별 선택해주세요."}
                    {...register("gender", {
                      required: "성별 필수값 입니다.",
                    })}
                    value={watch("gender")}
                    onValueChange={(value) => setValue("gender", value)}
                  />
                </div>
              </div>
              <div className="flex items-end gap-2">
                <div className="flex-1 flex flex-col gap-2 self-stretch">
                  <Text variant={"label"}>몸무게</Text>
                  <Input
                    placeholder="ex) 10"
                    {...register("weight", {
                      required: "몸무게는 필수값 입니다.",
                    })}
                  />
                </div>
              </div>

              <div className="fixed bottom-0 left-0 right-0 p-4 max-w-md mx-auto ">
                <Button
                  form={"findEmailForm"}
                  disabled={!isValid}
                  type="submit"
                >
                  다음
                </Button>
              </div>
            </div>
          </div>
        </section>
      </article>
    </form>
  );
};

export default PetForm;
