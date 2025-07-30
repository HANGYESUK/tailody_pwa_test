import { Card, Input, Text, toastMessage } from "@repo/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { getGroupMemberDetail } from "@repo/api";
import { useMyGroups } from "@/hook/useMyGroups.ts";
import { Copy } from "lucide-react";

type USER_MANAGE_FORM_TYPE = {
  name: string;
  phoneNumber: string;
  password: string;
  emergencyContact: string;
  note?: string;
};

export interface UserManageTabProps {
  userId: string;
  onUpdateSuccess?: () => void;
  isInputDisabled?: boolean;
}

const ManagerDetailUserManageTab = ({
  userId,
  onUpdateSuccess,
  isInputDisabled = true,
}: UserManageTabProps) => {
  const { selectedGroup } = useMyGroups();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { isDirty },
  } = useForm<USER_MANAGE_FORM_TYPE>({
    defaultValues: {
      name: "",
      password: "",
      phoneNumber: "",
      emergencyContact: "",
      note: "",
    },
    mode: "onChange",
  });

  // 현재 form 값들을 watch로 가져오기
  const formValues = watch();

  // API 호출
  const { data: userDetail } = useQuery({
    queryKey: ["getGroupMemberDetail", userId],
    queryFn: () =>
      getGroupMemberDetail({
        pathParams: {
          groupId: selectedGroup?.id || -1,
          memberId: userId,
        },
      }),
    enabled: !!userId || !!selectedGroup?.id,
  });

  useEffect(() => {
    if (userDetail?.data) {
      reset({
        name: userDetail.data.name,
        phoneNumber: userDetail.data.phoneNumber,
        emergencyContact: userDetail.data.emergencyContact,
        note: userDetail.data.note,
      });
    }
  }, [userId, userDetail]);

  // 클립보드 복사 함수
  const copyToClipboard = async (value?: string) => {
    if (!value || value.trim() === "") {
      toastMessage({
        message: "복사할 내용이 없습니다.",
        type: "error",
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(value);
      toastMessage({
        message: "클립보드에 복사되었습니다.",
        type: "success",
      });
    } catch (err) {
      console.error("클립보드 복사 실패:", err);
      toastMessage({
        message: "복사에 실패했습니다.",
        type: "error",
      });
    }
  };

  // 복사 아이콘 컴포넌트
  const CopyBtn = ({ value }: { value?: string }) => {
    return (
      <Copy
        className={"cursor-pointer"}
        width={18}
        height={18}
        onClick={() => copyToClipboard(value)}
      />
    );
  };

  return (
    <div className="w-full h-full">
      <Card className="p-6 h-full">
        <div className="flex justify-between items-center mb-6">
          <Text variant="label" size="lg">
            사용자 정보
          </Text>
        </div>

        <div className="space-y-4">
          <div>
            <Text size="sm" className="text-gray-600 mb-2">
              이름
            </Text>
            <div className="flex items-center gap-2">
              <Input
                type="text"
                disabled={isInputDisabled}
                {...register("name")}
                className="flex-1 h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                placeholder="이름이 없습니다."
              />
              <CopyBtn value={formValues.name} />
            </div>
          </div>

          <div>
            <Text size="sm" className="text-gray-600 mb-2">
              연락처
            </Text>
            <div className="flex items-center gap-2">
              <Input
                type="text"
                disabled={isInputDisabled}
                {...register("phoneNumber")}
                className="flex-1 h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                placeholder="연락처가 없습니다."
              />
              <CopyBtn value={formValues.phoneNumber} />
            </div>
          </div>

          <div>
            <Text size="sm" className="text-gray-600 mb-2">
              비상연락망
            </Text>
            <div className="flex items-center gap-2">
              <Input
                type="text"
                disabled={isInputDisabled}
                {...register("emergencyContact")}
                className="flex-1 h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                placeholder="비상연락망이 없습니다."
              />
              <CopyBtn value={formValues.emergencyContact} />
            </div>
          </div>

          <div>
            <Text size="sm" className="text-gray-600 mb-2">
              특이사항
            </Text>
            <div className="flex items-center gap-2">
              <Input
                type="text"
                disabled={isInputDisabled}
                {...register("note")}
                className="flex-1 h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
                placeholder="특이사항이 없습니다."
              />
              <CopyBtn value={formValues.note} />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ManagerDetailUserManageTab;
