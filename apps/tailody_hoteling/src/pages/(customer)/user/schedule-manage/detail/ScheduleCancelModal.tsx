import React, { useState } from "react";
import { Modal, Button, Text, Badge, TextArea } from "@repo/ui";

interface ScheduleCancelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

const ScheduleCancelModal: React.FC<ScheduleCancelModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [selectedReason, setSelectedReason] = useState<string[]>([]);
  const [customReason, setCustomReason] = useState<string>("");

  const cancelReasons = [
    { id: "schedule", label: "예약 시간 변경" },
    { id: "emergency", label: "개인사정" },
    { id: "other", label: "기타" },
  ];

  const handleReasonSelect = (reasonId: string) => {
    setSelectedReason((prevState) => [...prevState, reasonId]);
    if (reasonId !== "other") {
      setCustomReason("");
    }
  };

  const handleConfirm = () => {};

  const handleCancel = () => {
    onClose();
    // 상태 초기화
    setSelectedReason([]);
    setCustomReason("");
  };

  // 취소사유 핸들러
  const handleStatusToggle = (reasonId: string) => {
    setSelectedReason((prev) => {
      if (prev.includes(reasonId)) {
        // 이미 선택된 경우 배열에서 제거
        return prev.filter((item) => item !== reasonId);
      } else {
        // 선택되지 않은 경우 배열에 포함
        return [...prev, reasonId];
      }
    });
  };

  console.log("selectedReason", selectedReason);

  return (
    <Modal
      open={isOpen}
      onOpenChange={onClose}
      showCloseIcon={false}
      customSize={false}
      primaryButton={
        <Button
          onClick={handleConfirm}
          className={"bg-orange-500"}
          disabled={selectedReason.length === 0}
          aria-label="예약 취소 확인"
        >
          취소
        </Button>
      }
      secondaryButton={
        <Button
          onClick={handleCancel}
          variant="secondary"
          aria-label="예약 취소 취소"
        >
          닫기
        </Button>
      }
    >
      <div className="p-6">
        {/* 제목 */}
        <div className="text-center mb-6">
          <Text variant="label" size="xl" className="font-semibold">
            정말 예약을 취소하시겠습니까?
          </Text>
        </div>

        {/* 취소 사유 선택 */}
        <div className="flex items-center justify-start gap-2 flex-wrap">
          {/* 개별 상태 필터 */}
          {cancelReasons.map((item) => (
            <Badge
              key={item.id}
              className={`cursor-pointer px-2 py-2 ${
                selectedReason.includes(item.id)
                  ? "bg-orange-500 text-white hover:bg-orange-500"
                  : "bg-neutral-100 text-neutral-300 hover:bg-neutral-200"
              }`}
              onClick={() => handleStatusToggle(item.id)}
              role="button"
              aria-label={`${item.label} 상태 ${selectedReason.includes(item.id) ? "해제" : "선택"}`}
              aria-pressed={selectedReason.includes(item.id)}
            >
              {item.label}
            </Badge>
          ))}
        </div>

        {/* 기타 사유 입력 (기타 선택 시에만 표시) */}
        {selectedReason.includes("other") && (
          <div className="mt-6 text-left">
            <Text bold className="text-sm  mb-2">
              기타 사유
            </Text>
            <TextArea
              value={customReason}
              onChange={(e) => setCustomReason(e.target.value)}
              placeholder="예약 취소사유를 입력해주세요."
              className="w-full h-32 p-3 border border-gray-200 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
              aria-label="기타 취소 사유 입력"
            />
          </div>
        )}
      </div>
    </Modal>
  );
};

export default ScheduleCancelModal;
