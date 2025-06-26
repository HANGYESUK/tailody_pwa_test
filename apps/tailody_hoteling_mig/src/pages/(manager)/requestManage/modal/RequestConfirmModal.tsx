import { Modal, Text } from "@repo/ui";
import React, { ReactNode } from "react";
import formatDateTime from "@/utils/formatDateTime.ts";

export type REQUEST_FORM_TYPE = {
  id: string;
  name: string;
  userId: string;
  phoneNumber?: string;
  requestAt?: string;
  note?: string;
};

export interface RequestConfirmModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  onConfirm: (userData?: REQUEST_FORM_TYPE) => Promise<void> | void;
  requestData?: REQUEST_FORM_TYPE;
  children?: ReactNode;
  isLoading?: boolean; // 로딩 상태 추가
  rightBtn?: ReactNode;
  leftBtn?: ReactNode;
}

const RequestConfirmModal = ({
  open,
  onClose,
  title,
  onConfirm,
  requestData,
  isLoading = false,
  rightBtn,
  leftBtn,
}: RequestConfirmModalProps) => {
  const onSubmit = async (data: REQUEST_FORM_TYPE) => {
    try {
      await onConfirm(data);
    } catch (error) {
      console.error("고객 등록 및 반려 실패:", error);
    }
  };

  return (
    <Modal
      open={open}
      onOpenChange={onClose}
      showCloseIcon={false}
      customSize={true}
      width={"45vh"}
      height={"35vh"}
      primaryButton={rightBtn}
      secondaryButton={leftBtn}
    >
      <div className="w-full h-full text-left space-y-4 p-4">
        <div className={"border-b border-gray-100"}>
          <Text variant="label" size={"2xl"} className="mb-2">
            {title}
          </Text>
        </div>
        <div className="my-2 px-4 text-left flex-1">
          <div className="flex-col flex-1 justify-start items-center">
            <div>
              <Text size="sm" className="text-gray-600">
                이름
              </Text>
            </div>
            <div>
              <Text size="sm" bold>
                {requestData?.name}
              </Text>
            </div>
          </div>
          <div className="flex-col flex-1 justify-start items-center">
            <div>
              <Text size="sm" className="text-gray-600">
                연락처
              </Text>
            </div>
            <div>
              <Text size="sm" bold>
                {requestData?.phoneNumber}
              </Text>
            </div>
          </div>
          <div className="flex-col flex-1 justify-start items-center">
            <div>
              <Text size="sm" className="text-gray-600">
                요청시간
              </Text>
            </div>
            <div>
              <Text size="sm" bold>
                {formatDateTime(requestData?.requestAt || "")}
              </Text>
            </div>
          </div>
        </div>
        <div>
          <Text variant={"secondary"} size={"sm"}>
            사용 가능한 하우스를 확인해주세요.
          </Text>
        </div>
      </div>
    </Modal>
  );
};

export default RequestConfirmModal;
