import { Button, Input, Modal, Select, Text } from "@repo/ui";
import React, { useEffect, useState } from "react";

export type HOUSE_FORM_TYPE = {
  serialNumber: number;
  displayName: string;
  productType: string;
  size: string;
};

export interface HouseProductModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  houseFormData?: HOUSE_FORM_TYPE;
}

const HouseProductModal = ({
  open,
  onClose,
  title,
  houseFormData,
}: HouseProductModalProps) => {
  const [selectedHouse, setSelectedHouse] = useState<HOUSE_FORM_TYPE>();

  useEffect(() => {
    if (houseFormData) {
      setSelectedHouse(houseFormData);
    }
  }, [houseFormData]);

  return (
    <Modal
      open={open}
      onOpenChange={() => {
        onClose();
      }}
      title={title}
      showCloseIcon={false}
      customSize={true}
      width="50vw"
      height="85vh"
      maxWidth="1200px"
      maxHeight="900px"
      primaryButton={
        <Button
          className="w-full"
          onClick={() => {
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
            onClose();
          }}
        >
          취소
        </Button>
      }
    >
      <div className="flex flex-col gap-4 w-full w text-left px-6">
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            시리얼 번호
          </Text>
          <Input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="시리얼 번호를 입력하세요"
            value={selectedHouse?.serialNumber || ""}
            onChange={(e) =>
              setSelectedHouse((prev) => {
                if (prev) {
                  return { ...prev, name: e.target.value };
                }
              })
            }
          />
        </div>
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            하우스 이름
          </Text>
          <Input
            type="email"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="하우스 이름을 입력하세요"
            value={selectedHouse?.displayName || ""}
            onChange={(e) =>
              setSelectedHouse((prev) => {
                if (prev) {
                  return { ...prev, email: e.target.value };
                }
              })
            }
          />
        </div>
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            제품 모델
          </Text>
          <Select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedHouse?.productType || ""}
            placeholder={"모델을 선택해주세요."}
            onValueChange={(productType) =>
              setSelectedHouse((prev) => {
                if (prev) {
                  return { ...prev, productType: productType };
                }
              })
            }
            options={[
              {
                label: "뮤트 스퀘어",
                value: "MUTE_SQUARE",
              },
              {
                label: "뮤트 프리미엄",
                value: "MUTE_PREMIUM",
              },
            ]}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Text variant={"label"} className="text-md">
            사이즈
          </Text>
          <Select
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={selectedHouse?.size || ""}
            placeholder={"사이즈를 선택해주세요."}
            onValueChange={(size) =>
              setSelectedHouse((prev) => {
                if (prev) {
                  return { ...prev, size: size };
                }
              })
            }
            options={[
              {
                label: "소형",
                value: "SM",
              },
              {
                label: "중형",
                value: "MD",
              },
              {
                label: "대형",
                value: "LG",
              },
              {
                label: "커스텀",
                value: "CUSTOM",
              },
            ]}
          />
        </div>
      </div>
    </Modal>
  );
};

export default HouseProductModal;
