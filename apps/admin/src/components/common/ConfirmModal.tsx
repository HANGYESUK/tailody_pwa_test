import { Button, Modal, Text } from "../../../../../packages/ui/src";
import * as React from "react";

export interface ConfirmModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  onClickConfirm: () => void;
  isLoading?: boolean;
}

const ConfirmModal = ({
  open,
  title,
  onClose,
  onClickConfirm,
  isLoading = false,
}: ConfirmModalProps) => {
  return (
    <Modal
      open={open}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      primaryButton={
        <Button
          className="w-full"
          onClick={onClickConfirm}
          disabled={isLoading} // 로딩 중에는 버튼 비활성화
        >
          {isLoading ? "삭제 중..." : "확인"}
        </Button>
      }
      secondaryButton={
        <Button variant="outline" onClick={onClose}>
          취소
        </Button>
      }
      footerClassName={"flex flex-col justify-center"}
    >
      <div className="w-full flex flex-col items-center justify-center">
        <Text variant="label" className="font-bold mb-4 block text-left">
          {title}
        </Text>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
