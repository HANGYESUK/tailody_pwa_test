import { useEffect, useState } from "react";
import { Button, Modal, Text, TextArea } from "@repo/ui";

interface CancelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCancel: (reason: string) => void;
}

const CancelModal = ({ isOpen, onClose, onCancel }: CancelModalProps) => {
  const [cancelReason, setCancelReason] = useState("");

  // 모달이 닫힐 때 취소사유 초기화
  useEffect(() => {
    if (!isOpen) {
      setCancelReason("");
    }
  }, [isOpen]);

  const handleCancel = () => {
    if (cancelReason.trim()) {
      onCancel(cancelReason);
      onClose();
    }
  };

  const handleClose = () => {
    onClose();
  };

  return (
    <Modal
      open={isOpen}
      onOpenChange={onClose}
      title="정말 일정을 취소하시겠습니까?"
      showCloseIcon={false}
      primaryButton={
        <Button
          onClick={handleCancel}
          variant={"destructive"}
          size="sm"
          disabled={!cancelReason.trim()}
        >
          취소
        </Button>
      }
      secondaryButton={
        <Button onClick={handleClose} variant="secondary" size="sm">
          닫기
        </Button>
      }
    >
      <div className="space-y-4 px-2">
        <div className="space-y-2 text-left mt-4">
          <Text size="sm" bold>
            취소 사유
          </Text>
          <TextArea
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
            placeholder="예약 취소사유를 입력해주세요."
            rows={20}
            className="w-full h-20"
          />
        </div>
        <Text size="xs" className="text-gray-500">
          * 취소 사유를 입력하셔야 취소가 가능합니다.
        </Text>
      </div>
    </Modal>
  );
};

export default CancelModal;
