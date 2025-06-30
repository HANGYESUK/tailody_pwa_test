import { Button, Card, Input, Text, toastMessage } from "@repo/ui";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getAdminUserDetail, putAdminUserUpdate } from "@repo/api";
import { USER_ROLE_ENUM, USER_STATUS_ENUM } from "@repo/api";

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
}

const ManagerDetailUserManageTab = ({
  userId,
  onUpdateSuccess,
}: UserManageTabProps) => {
  const { register, handleSubmit, reset } = useForm<USER_MANAGE_FORM_TYPE>({
    defaultValues: {
      name: "",
      password: "",
      phoneNumber: "",
      emergencyContact: "",
      note: "",
    },
    mode: "onChange",
  });

  // API 호출
  const { data: userDetail } = useQuery({
    queryKey: ["getAdminUserDetail", userId],
    queryFn: () =>
      getAdminUserDetail({
        pathParams: {
          userId: userId,
        },
      }),
    enabled: !!userId,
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

  const { mutateAsync: updateUser, isPending: isUpdateUserPending } =
    useMutation({
      mutationFn: (data: USER_MANAGE_FORM_TYPE) =>
        putAdminUserUpdate({
          pathParams: {
            userId: userId,
          },
          bodyParams: {
            ...data,
            role: USER_ROLE_ENUM.USER,
            status: USER_STATUS_ENUM.ACTIVE,
          },
        }),
      onSuccess: (data) => {
        if (data.success) {
          toastMessage({
            message: "사용자 정보가 수정되었습니다.",
            type: "success",
          });
          if (onUpdateSuccess) {
            onUpdateSuccess();
          }
        } else {
          toastMessage({
            message: `사용자 수정 실패: ${data.message}`,
            type: "error",
          });
        }
      },
      onError: () => {
        toastMessage({
          message: "사용자 수정 중 오류가 발생했습니다",
          type: "error",
        });
      },
    });

  const onSubmit = (data: USER_MANAGE_FORM_TYPE) => {
    updateUser(data);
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
            <Input
              type="text"
              disabled={isUpdateUserPending}
              {...register("name")}
              className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
              placeholder="알림 이름을 입력하세요."
            />
          </div>

          <div>
            <Text size="sm" className="text-gray-600 mb-2">
              연락처
            </Text>
            <Input
              type="text"
              disabled={isUpdateUserPending}
              {...register("phoneNumber")}
              className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
              placeholder="연락처를 입력하세요."
            />
          </div>

          <div>
            <Text size="sm" className="text-gray-600 mb-2">
              비밀번호
            </Text>
            <Input
              type="password"
              disabled={isUpdateUserPending}
              {...register("password")}
              className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
              placeholder="비밀번호를 입력하세요."
            />
          </div>

          <div>
            <Text size="sm" className="text-gray-600 mb-2">
              비상연락망
            </Text>
            <Input
              type="text"
              disabled={isUpdateUserPending}
              {...register("emergencyContact")}
              className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
              placeholder="비상연락망 입력하세요."
            />
          </div>

          <div>
            <Text size="sm" className="text-gray-600 mb-2">
              특이사항
            </Text>
            <Input
              type="text"
              disabled={isUpdateUserPending}
              {...register("note")}
              className="w-full h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
              placeholder="특이사항을 입력하세요."
            />
          </div>
          <div className="flex gap-3">
            <Button
              onClick={handleSubmit(onSubmit)}
              size={"sm"}
              className="w-[150px]"
              isLoading={isUpdateUserPending}
            >
              수정하기
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ManagerDetailUserManageTab;
