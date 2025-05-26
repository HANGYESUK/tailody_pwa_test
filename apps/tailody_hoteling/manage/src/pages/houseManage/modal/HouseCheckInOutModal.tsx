import { Button, Modal, Select, Text, Input } from "@repo/ui";
import React, { ReactNode, useState } from "react";

export interface UsageDetail {
  label: string;
  value: string;
}

export type USER_FORM_TYPE = {
  name: string;
  phoneNumber: string;
  petName: string;
};

export interface HouseCheckInOutModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  onConfirm?: () => void;
  userData?: USER_FORM_TYPE;
  productSerialNum: number;
  children?: ReactNode;
}

const HouseCheckInOutModal = ({
  open,
  onClose,
  onConfirm,
  title,
  userData,
  productSerialNum,
  children,
}: HouseCheckInOutModalProps) => {
  const [selectUser, setSelectUser] = useState(userData);

  return (
    <Modal
      open={open}
      onOpenChange={onClose}
      title={title}
      showCloseIcon={false}
      customSize={true}
      width="40vw"
      height="85vh"
      maxWidth="1200px"
      maxHeight="900px"
      primaryButton={
        <Button className="w-full" onClick={onConfirm}>
          퇴실
        </Button>
      }
      secondaryButton={
        <Button variant="outline" className="w-full" onClick={onClose}>
          취소
        </Button>
      }
    >
      <div className="w-full text-left space-y-4 p-4">
        <div>
          <Text variant="label" className="text-md mb-2">
            사용자
          </Text>
          <Select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={userData ? userData.name : selectUser?.name}
            placeholder={"모델을 선택해주세요."}
            onValueChange={(user) =>
              setSelectUser((prev) => {
                if (prev) {
                  return { ...prev, name: user };
                }
              })
            }
            disabled={!!userData}
            options={[
              {
                label: "홍길동",
                value: "홍길동",
              },
              {
                label: "김춘추",
                value: "김춘추",
              },
              {
                label: "강호동",
                value: "강호동",
              },
              {
                label: "유재석",
                value: "유재석",
              },
            ]}
          />
        </div>

        <div>
          <Text variant="label" className="text-md mb-2">
            휴대전화
          </Text>
          <Input
            type=""
            disabled={true}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectUser?.phoneNumber || ""}
          />
        </div>

        <div>
          <Text variant="label" className="text-md mb-2">
            반려동물 이름
          </Text>
          <Input
            type=""
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled={true}
            value={selectUser?.petName || ""}
          />
        </div>

        <div>
          <Text variant="label" className="text-md mb-2">
            하우스 시리얼 번호
          </Text>
          <Input
            type=""
            disabled={true}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={productSerialNum || ""}
          />
        </div>

        <div>{children}</div>
      </div>
    </Modal>
  );
};

export default HouseCheckInOutModal;
