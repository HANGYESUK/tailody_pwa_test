import { useState, useEffect } from "react";
import { Button, DateInput, Input, Text } from "@repo/ui";
import { ChevronLeft } from "lucide-react";
import { UserInfo } from "@/pages/(customer)/user/mypage/type";
import useHeader from "@/hook/useHeader.ts";
import { useLocation } from "react-router";
import { useBottomNavStore } from "@/stores/useBottomNavStore.ts";

export interface UsageInfoFormProps {
  isOpen: boolean;
  onClose: () => void;
  editField: "name" | "birthDate" | "phoneNumber" | null;
  userInfo: UserInfo;
  onSave: (field: keyof UserInfo, value: string) => void;
}

const UserInfoForm = ({
  isOpen,
  onClose,
  editField,
  userInfo,
  onSave,
}: UsageInfoFormProps) => {
  const [inputValue, setInputValue] = useState("");
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);

  const { updateHeaderShow } = useHeader();

  const { hideBottomNavbar } = useBottomNavStore();

  useEffect(() => {
    updateHeaderShow(false);
    hideBottomNavbar();
  }, [isOpen]);

  useEffect(() => {
    if (editField) {
      if (editField === "birthDate") {
        // birthDate는 날짜 형식으로 변환
        const dateStr = userInfo[editField].replace(/\./g, "-");
        setSelectedDate(new Date(dateStr));
      } else {
        setInputValue(userInfo[editField]);
      }
    }
  }, [editField, userInfo]);

  const handleSave = () => {
    if (editField) {
      if (editField === "birthDate" && selectedDate) {
        const formattedDate = selectedDate
          .toLocaleDateString("ko-KR")
          .replace(/\s/g, "")
          .replace(/\//g, ".");
        onSave(editField, formattedDate);
      } else {
        onSave(editField, inputValue);
      }
    }
    onClose();
  };

  const getTitle = () => {
    switch (editField) {
      case "name":
        return "이름을 입력해 주세요";
      case "birthDate":
        return "생년월일을 선택해 주세요";
      case "phoneNumber":
        return "휴대폰 번호를 입력해 주세요";
      default:
        return "";
    }
  };

  // isOpen이 false면 렌더링하지 않음
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 bg-white">
      {/* 헤더 영역 */}
      <div className="flex flex-col h-full">
        {/* 상단 네비게이션 */}
        <div className="flex items-center justify-between p-4">
          <button
            onClick={onClose}
            aria-label="이전 화면으로 돌아가기"
            className="flex items-center justify-center p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <div className="flex-1" />
        </div>

        {/* 제목 영역 */}
        <div className="px-4 py-2 text-left">
          <Text size="lg" bold className="text-gray-900">
            {getTitle()}
          </Text>
        </div>

        {/* 입력 영역 */}
        <div className="flex-1 px-4">
          <div className="space-y-4">
            {editField === "birthDate" ? (
              <DateInput
                placeholder="생년월일을 선택해주세요"
                onSelectDate={setSelectedDate}
                initialValue={selectedDate}
                className="w-full"
                aria-label="생년월일 선택"
              />
            ) : (
              <Input
                type={editField === "phoneNumber" ? "tel" : "text"}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={
                  editField === "name"
                    ? "이름을 입력하세요"
                    : "휴대폰 번호를 입력하세요"
                }
                className="w-full"
                aria-label={
                  editField === "name" ? "이름 입력" : "휴대폰 번호 입력"
                }
              />
            )}
          </div>
        </div>

        {/* 하단 버튼 영역 */}
        <div className="p-4">
          <Button
            variant="default"
            size={"lg"}
            onClick={handleSave}
            aria-label="정보 수정 완료"
          >
            수정하기
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UserInfoForm;
