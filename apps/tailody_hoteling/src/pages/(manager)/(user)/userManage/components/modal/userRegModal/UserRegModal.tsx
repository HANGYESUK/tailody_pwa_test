import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, Input, Modal, Text, TextArea } from "@repo/ui";
import { XIcon } from "lucide-react";
import ManagerPetRegForm, {
  Pet,
  PetFormType,
} from "@/pages/(manager)/(user)/userManage/components/modal/userRegModal/ManagerPetRegForm.tsx";

// User registration data type
export type UserFormType = {
  name: string;
  phone: string;
  petIds?: string[];
  emergencyContact: string;
  note: string;
  password?: string;
  email?: string;
};

export interface UserRegModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: UserFormType) => void;
  title: string;
  isLoading?: boolean;
}

const ManagerUserRegModal: React.FC<UserRegModalProps> = ({
  open,
  onClose,
  onSubmit,
  title,
  isLoading = false,
}) => {
  const [showPetForm, setShowPetForm] = useState(false);
  const [pets, setPets] = useState<PetFormType[]>([]);
  const [editingPet, setEditingPet] = useState<Pet | null>(null);

  // User registration form
  const userForm = useForm<UserFormType>({
    defaultValues: {
      name: "",
      phone: "",
      petIds: [],
      emergencyContact: "",
      note: "",
    },
    mode: "onChange",
  });

  const handleUserSubmit = (formData: UserFormType) => {
    const submitData = {
      ...formData,
      pets: pets.map((pet) => pet.id),
    };
    onSubmit(submitData);
  };

  const handlePetSubmit = (pet: PetFormType) => {
    if (editingPet) {
      console.log("update pet", pet);
      // 수정
      setPets((prev) => prev.map((item) => (item.id === pet.id ? pet : item)));
    } else {
      // 추가
      setPets((prev) => [...prev, pet]);
    }
    setShowPetForm(false);
    setEditingPet(null);
  };

  const removePet = (petId: string) => {
    console.log("pets", pets);
    console.log("petId", petId);
    setPets((prev) => prev.filter((pet) => pet.id !== petId));
  };

  const editPet = (pet: Pet) => {
    setEditingPet(pet);
    setShowPetForm(true);
  };

  const handleClose = () => {
    userForm.reset();
    setPets([]);
    setShowPetForm(false);
    setEditingPet(null);
    onClose();
  };

  // const isUserFormValid = () => {
  //   const values = userForm.getValues();
  //   return values.name.trim() !== "" && values.phone.trim() !== "";
  // };

  return (
    <Modal
      open={open}
      onOpenChange={handleClose}
      title={title}
      primaryButton={
        <Button
          onClick={userForm.handleSubmit(handleUserSubmit)}
          disabled={isLoading}
        >
          {isLoading ? "등록중..." : "등록"}
        </Button>
      }
      secondaryButton={
        <Button variant="outline" onClick={handleClose}>
          취소
        </Button>
      }
    >
      <div className="w-full text-left space-y-4 p-4">
        {/* 이름 */}
        <div>
          <Text variant="label">이름</Text>
          <Controller
            name="name"
            control={userForm.control}
            rules={{ required: "이름은 필수입니다" }}
            render={({ field }) => (
              <Input {...field} placeholder="이름을 입력해주세요." />
            )}
          />
          {userForm.formState.errors.name && (
            <Text size="sm" className="text-red-500">
              {userForm.formState.errors.name.message}
            </Text>
          )}
        </div>

        {/* 연락처 */}
        <div>
          <Text variant="label">연락처</Text>
          <Controller
            name="phone"
            control={userForm.control}
            rules={{ required: "연락처는 필수입니다" }}
            render={({ field }) => (
              <Input {...field} placeholder="연락처를 입력해주세요." />
            )}
          />
          {userForm.formState.errors.phone && (
            <Text size="sm" className="text-red-500">
              {userForm.formState.errors.phone.message}
            </Text>
          )}
        </div>

        {/* 반려동물 */}
        <div>
          <div className="flex items-center justify-between">
            <Text variant="label">반려동물</Text>
            <Text
              bold
              className={"text-blue-500 cursor-pointer py-2"}
              onClick={() => {
                setEditingPet(null);
                setShowPetForm(true);
              }}
            >
              추가
            </Text>
          </div>
          <div className="flex flex-wrap gap-2 min-h-[40px] p-2 border border-gray-300 rounded-xl">
            {pets.map((pet) => (
              <div
                key={pet.id}
                className="inline-flex items-center gap-1 bg-blue-100 hover:bg-blue-200 rounded-full px-3 py-1 text-sm cursor-pointer transition-colors"
                onClick={() => editPet(pet)}
              >
                <Text className="font-bold text-xs text-blue-800">
                  {pet.name}
                </Text>
                <XIcon
                  onClick={(e) => {
                    e.stopPropagation();
                    removePet(pet.id);
                    // setEditingPet(null);
                    // setShowPetForm(false);
                  }}
                  className={"w-1/4"}
                />
              </div>
            ))}
            {pets.length === 0 && (
              <Text variant="secondary" size="sm" className={"py-1 rounded"}>
                반려동물을 등록해주세요
              </Text>
            )}
          </div>
        </div>

        {/* 비상연락망 */}
        <div className="flex flex-col gap-2">
          <Text variant="label">비상연락망</Text>
          <Controller
            name="emergencyContact"
            control={userForm.control}
            render={({ field }) => (
              <Input {...field} placeholder="비상연락망을 입력해주세요." />
            )}
          />
        </div>
        {/* 비밀번호 */}
        <div className="flex flex-col gap-2">
          <Text variant="label">비밀번호</Text>
          <Controller
            name="password"
            control={userForm.control}
            render={({ field }) => (
              <Input
                type={"password"}
                {...field}
                placeholder="비밀번호를 입력해주세요."
              />
            )}
          />
        </div>

        {/* 특이사항 */}
        <div className="flex flex-col gap-2">
          <Text variant="label">특이사항</Text>
          <Controller
            name="note"
            control={userForm.control}
            render={({ field }) => (
              <TextArea
                {...field}
                maxLength={255}
                className="w-full px-3 h-20"
                rows={5}
                placeholder="고객의 특이사항을 입력해주세요."
              />
            )}
          />
        </div>
      </div>

      {/* Pet Registration Modal - positioned to the right of main modal */}
      {showPetForm && (
        <ManagerPetRegForm
          open={showPetForm}
          onClose={() => {
            setShowPetForm(false);
            setEditingPet(null);
          }}
          onSubmit={handlePetSubmit}
          editingPet={editingPet}
        />
      )}
    </Modal>
  );
};

export default ManagerUserRegModal;
