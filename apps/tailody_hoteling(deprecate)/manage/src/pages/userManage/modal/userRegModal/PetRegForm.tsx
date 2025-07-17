// Pet Registration Modal Component
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, Checkbox, DateInput, Input, Select, Text } from "@repo/ui";

// Pet registration data type
export type PetFormType = {
  id: string;
  name: string;
  species: string;
  breed: string;
  age: number;
  gender: string;
  birthDate: string;
  weight: number;
  isNeutered: boolean;
  notes: string;
};

export type Pet = {
  id: string;
  name: string;
  species: string;
  breed: string;
};

export interface PetRegModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (pet: PetFormType) => void;
  editingPet?: Pet | null;
}

const specOptions = [
  {
    label: "강아지",
    value: "dog",
  },
  {
    label: "고양이",
    value: "cat",
  },
  {
    label: "기타",
    value: "env",
  },
];

const breedOptions = [
  {
    label: "포메라니안",
    value: "포메라니안",
  },
  {
    label: "골든 리트리버",
    value: "골든 리트리버",
  },
  {
    label: "비글",
    value: "비글",
  },
];

const sexOptions = [
  {
    label: "수컷",
    value: "male",
  },
  {
    label: "암컷",
    value: "female",
  },
  {
    label: "중성",
    value: "middle",
  },
];

const PetRegForm: React.FC<PetRegModalProps> = ({
  open,
  onClose,
  onSubmit,
  editingPet,
}) => {
  const petForm = useForm<PetFormType>({
    defaultValues: {
      name: "",
      species: "",
      breed: "",
      age: 0,
      gender: "",
      birthDate: "",
      isNeutered: false,
      notes: "",
    },
    mode: "onChange",
  });

  // Reset form when editing pet changes
  useEffect(() => {
    if (editingPet) {
      petForm.reset({
        ...editingPet,
      });
    } else {
      petForm.reset({
        name: "",
        species: "",
        breed: "",
        age: 0,
        gender: "",
        birthDate: "",
        isNeutered: false,
        notes: "",
      });
    }
  }, [editingPet, petForm]);

  const handlePetSubmit = () => {
    const petData = petForm.getValues();

    onSubmit({ ...petData });
    petForm.reset();
  };

  // console.log("petForm.watch()", petForm.watch());

  console.log("editingPet", editingPet);

  if (!open) return null;

  return (
    <div
      className="fixed z-[500] w-full max-w-md"
      style={{
        left: "calc(50% + 250px)", // UserRegModal 중앙에서 오른쪽으로 이동
        top: "50%",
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
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">
                반려동물 {editingPet ? "수정" : "등록"}
              </h2>
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700 text-xl leading-none"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-4 text-left">
              {/* 분류 */}
              <div className="flex flex-col gap-2">
                <Text variant="label">분류</Text>
                <Controller
                  name="species"
                  control={petForm.control}
                  rules={{ required: "분류는 필수입니다" }}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      placeholder="분류를 선택해주세요"
                      options={specOptions}
                    />
                  )}
                />
                {petForm.formState.errors.species && (
                  <Text size="sm" className="text-red-500">
                    {petForm.formState.errors.species.message}
                  </Text>
                )}
              </div>

              {/* 품종 */}
              <div className="flex flex-col gap-2">
                <Text variant="label">품종</Text>
                <Controller
                  name="breed"
                  control={petForm.control}
                  rules={{ required: "품종은 필수입니다" }}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      placeholder="품종을 선택해주세요."
                      options={breedOptions}
                    />
                  )}
                />
                {petForm.formState.errors.breed && (
                  <Text size="sm" className="text-red-500">
                    {petForm.formState.errors.breed.message}
                  </Text>
                )}
              </div>

              {/* 이름 */}
              <div className="flex flex-col gap-2">
                <Text variant="label">이름</Text>
                <Controller
                  name="name"
                  control={petForm.control}
                  rules={{ required: "이름은 필수입니다" }}
                  render={({ field }) => (
                    <Input {...field} placeholder="이름을 입력해주세요." />
                  )}
                />
                {petForm.formState.errors.name && (
                  <Text size="sm" className="text-red-500">
                    {petForm.formState.errors.name.message}
                  </Text>
                )}
              </div>

              {/* 생년월일 */}
              <div className="flex flex-col gap-2">
                <Text variant="label">생년월일</Text>
                <Controller
                  name="birthDate"
                  control={petForm.control}
                  render={({ field }) => (
                    <DateInput {...field} onSelectDate={field.onChange} />
                  )}
                />
              </div>

              {/* 성별 */}
              <div className="flex flex-col gap-2">
                <Text variant="label">성별</Text>
                <Controller
                  name="gender"
                  control={petForm.control}
                  render={({ field }) => (
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                      placeholder="성별을 선택해주세요."
                      options={sexOptions}
                    />
                  )}
                />
              </div>

              {/* 중성화 여부 */}
              <div className="flex flex-col gap-2">
                <Text variant="label">중성화 여부</Text>
                <Controller
                  name="isNeutered"
                  control={petForm.control}
                  render={({ field }) => (
                    <Checkbox
                      label={"중성화 완료"}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                      id="neutered"
                    />
                  )}
                />
              </div>

              {/* 몸무게 */}
              <div className="flex flex-col gap-2">
                <Text variant="label">몸무게</Text>
                <Controller
                  name="weight"
                  control={petForm.control}
                  render={({ field }) => (
                    <Input {...field} placeholder="ex) 5kg" type={"number"} />
                  )}
                />
              </div>
            </div>
          </section>

          <footer className="flex gap-2">
            <Button
              onClick={handlePetSubmit}
              // disabled={!isPetFormValid()}
              className="flex-1"
            >
              {editingPet ? "수정" : "등록"}
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1">
              취소
            </Button>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default PetRegForm;
