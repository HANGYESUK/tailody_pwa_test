import {
  Button,
  Input,
  Modal,
  Select,
  Text,
} from "../../../../../../packages/ui/src";
import React, { useEffect, useMemo, useState } from "react";
import { UserManageDataType } from "@/constants/USER_MANAGE_MOCK.ts";
import PetModal from "@/pages/userManage/modal/PetModal.tsx";

interface UserModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  userFormData?: UserManageDataType;
}

const UserModal = ({
  open,
  onClose,
  title = "사용자 수정",
  userFormData,
}: UserModalProps) => {
  const [isPetModalOpen, setIsPetModalOpen] = useState(false);

  const [selectedUser, setSelectedUser] = useState<UserManageDataType>();

  // 수정 모달인지 생성 모달인지 체크
  const isEditMode = useMemo(() => {
    return !!userFormData;
  }, [userFormData]);

  useEffect(() => {
    if (userFormData) {
      setSelectedUser(userFormData);
    }
  }, [userFormData]);

  // 반려동물 추가 핸들러
  const handleAddPet = () => {
    setIsPetModalOpen((prev) => !prev);
  };

  // 반려동물 저장 핸들러
  const handleSavePet = (pet: {
    id: string;
    name: string;
    type: string;
    age: string;
  }) => {
    setIsPetModalOpen(false);
  };

  return (
    <Modal
      open={open}
      onOpenChange={() => {
        setIsPetModalOpen(false);
        onClose();
      }}
      primaryButton={
        <Button
          className="w-full"
          onClick={() => {
            setIsPetModalOpen(false);
            onClose();
          }}
        >
          저장
        </Button>
      }
      secondaryButton={
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            setIsPetModalOpen(false);
            onClose();
          }}
        >
          취소
        </Button>
      }
    >
      <h2 className="text-lg font-semibold mb-4">{title}</h2>
      <div className="flex flex-col gap-4 w-full w text-left">
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            이름
          </Text>
          <Input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="이름을 입력하세요"
            value={selectedUser?.name || ""}
            onChange={(e) =>
              setSelectedUser((prev) => {
                if (prev) {
                  return { ...prev, name: e.target.value };
                }
              })
            }
          />
        </div>
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            이메일
          </Text>
          <Input
            type="email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="이메일을 입력하세요"
            value={selectedUser?.email || ""}
            onChange={(e) =>
              setSelectedUser((prev) => {
                if (prev) {
                  return { ...prev, email: e.target.value };
                }
              })
            }
          />
        </div>
        {/* 반려동물 필드 */}
        {userFormData?.id && (
          <div>
            <div className="flex justify-between items-center mb-1">
              <div className={"w-full flex flex-col gap-2"}>
                <div className={"flex items-center justify-between"}>
                  <div>
                    <Text variant={"label"} className="text-md flex-1">
                      반려동물
                    </Text>
                  </div>
                  <div>
                    <Button
                      variant="ghost"
                      className="h-7 py-1 text-xs"
                      onClick={handleAddPet}
                    >
                      추가
                    </Button>
                  </div>
                </div>
                <div>
                  <Input />
                </div>
              </div>

              {/* 반려동물 등록 모달 - 사용자 수정 모달 오른쪽에 위치 */}
              {open && isPetModalOpen && <PetModal onClose={() => onClose()} />}
            </div>
          </div>
        )}
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            상태
          </Text>
          <Select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedUser?.role || ""}
            placeholder={"권한을 선택해주세요."}
            onValueChange={(role) =>
              setSelectedUser((prev) => {
                if (prev) {
                  return { ...prev, role: role };
                }
              })
            }
            options={[
              {
                label: "ADMIN",
                value: "ADMIN",
              },
              {
                label: "USER",
                value: "USER",
              },
            ]}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            하우스
          </Text>
          <Select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedUser?.role || ""}
            placeholder={"권한을 선택해주세요."}
            onValueChange={(role) =>
              setSelectedUser((prev) => {
                if (prev) {
                  return { ...prev, role: role };
                }
              })
            }
            options={[
              {
                label: "ADMIN",
                value: "ADMIN",
              },
              {
                label: "USER",
                value: "USER",
              },
            ]}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            역할
          </Text>
          <Select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedUser?.role || ""}
            placeholder={"권한을 선택해주세요."}
            onValueChange={(role) =>
              setSelectedUser((prev) => {
                if (prev) {
                  return { ...prev, role: role };
                }
              })
            }
            options={[
              {
                label: "ADMIN",
                value: "ADMIN",
              },
              {
                label: "USER",
                value: "USER",
              },
            ]}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            권한
          </Text>
          <Select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedUser?.role || ""}
            placeholder={"권한을 선택해주세요."}
            onValueChange={(role) =>
              setSelectedUser((prev) => {
                if (prev) {
                  return { ...prev, role: role };
                }
              })
            }
            options={[
              {
                label: "ADMIN",
                value: "ADMIN",
              },
              {
                label: "USER",
                value: "USER",
              },
            ]}
          />
        </div>
      </div>
    </Modal>
  );
};

export default UserModal;
