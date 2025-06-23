import * as React from "react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { TabItem } from "@repo/ui";
import { Button, CustomTabs, Input, Text } from "@repo/ui";
import useHeader from "@/hook/useHeader";
import { useInputError } from "@/hook/useInputError";
import { useNavigate } from "react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getMyInfo, patchMyInfo, postLogout } from "@repo/api";

interface UserInfoForm {
  name: string;
  phoneNumber: string;
  emergencyContact: string;
}

interface UsageInfoForm {
  // 이용정보 관련 필드들
  joinDate: string;
  usageTime: string;
  premiumSnack: boolean;
  englishMode: boolean;
  playTimeRestriction: boolean;
}

type FormData = UserInfoForm & UsageInfoForm;

const CustomerUsageInfoPage = () => {
  const [activeTab, setActiveTab] = useState<string>("userInfo");

  useHeader({
    title: "사용자 관리",
    showBack: false,
  });

  const navigate = useNavigate();

  const {
    data: myInfo,
    refetch,
    isLoading,
  } = useQuery({
    queryKey: ["getMyInfo"],
    queryFn: getMyInfo,
  });

  const { mutateAsync: modifiedMyinfo, isPending: isModifiPending } =
    useMutation({
      mutationFn: patchMyInfo,
      onSuccess: () => {
        refetch();
      },
    });

  const { mutateAsync: logout } = useMutation({
    mutationFn: postLogout,
    onSuccess: () => {
      logoutHandler();
    },
  });

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    window.location.href = "/login";
  };

  const {
    register,
    setValue,
    watch,
    formState: { errors, isValid },
    reset,
    handleSubmit,
  } = useForm<FormData>({
    mode: "all",
    defaultValues: {
      name: "",
      phoneNumber: "",
      emergencyContact: "",
      joinDate: "",
      usageTime: "",
    },
  });

  useEffect(() => {
    if (myInfo?.success && myInfo.data) {
      reset({
        name: myInfo.data?.name,
        phoneNumber: myInfo.data.email,
        emergencyContact: myInfo.data.email,
        joinDate: "2025-09-15 10:34",
        usageTime: "3시간 22분",
      });
    }
  }, [myInfo]);

  const { getInputError } = useInputError<FormData>({
    formError: errors,
  });

  const handleSave = (data: FormData) => {
    console.log("저장된 데이터:", data);
    // API 호출 또는 저장 로직 구현
  };

  const handleModify = () => {
    console.log("수정하기 클릭");
    // 수정 모드 활성화 로직
  };

  const tabItems: TabItem[] = [
    {
      value: "userInfo",
      label: "사용자 정보",
      content: (
        <div className="flex flex-col gap-6 mt-6 text-left h-full">
          <div className="flex flex-col gap-2">
            <Text variant="label" className="font-medium">
              이름
            </Text>
            <Input
              {...register("name", {
                required: "이름은 필수 입력입니다.",
              })}
              status={getInputError("name")}
              placeholder="이름을 입력해 주세요"
              onChange={(e) => setValue("name", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Text variant="label" className="font-medium">
              휴대전화 번호
            </Text>
            <Input
              {...register("phoneNumber", {
                required: "휴대전화 번호는 필수 입력입니다.",
                pattern: {
                  value: /^010\d{8}$/,
                  message: "올바른 휴대전화 번호를 입력해주세요.",
                },
              })}
              status={getInputError("phoneNumber")}
              placeholder="휴대전화 번호를 입력해 주세요"
              onChange={(e) => setValue("phoneNumber", e.target.value)}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Text variant="label" className="font-medium">
              비상연락망
            </Text>
            <Input
              {...register("emergencyContact", {
                pattern: {
                  value: /^010\d{8}$/,
                  message: "올바른 휴대전화 번호를 입력해주세요.",
                },
              })}
              status={getInputError("emergencyContact")}
              placeholder="비상연락망을 입력해 주세요"
              onChange={(e) => setValue("emergencyContact", e.target.value)}
            />
          </div>

          <div className="mt-4 w-1/4">
            <Button
              onClick={handleSubmit(handleSave)}
              variant={"light"}
              disabled={!isValid}
            >
              수정하기
            </Button>
          </div>
          <div>
            <Button
              variant="ghost"
              className="w-full mt-2 border-red-500 text-red-500 rounded-xl py-3"
              onClick={async () => await logout()}
            >
              로그아웃
            </Button>
          </div>
        </div>
      ),
    },
    {
      value: "usageInfo",
      label: "이용정보",
      content: (
        <div className="flex flex-col gap-6 mt-6 text-left">
          {/* 사용 내역 섹션 */}
          <div className="flex flex-col gap-4">
            <Text variant="label" className="text-lg border-b border-gray-100">
              사용 내역
            </Text>

            <div className="flex flex-col gap-3 pb-4">
              <div className="flex justify-between items-center">
                <Text
                  variant={"secondary"}
                  size={"sm"}
                  className={"font-semibold"}
                >
                  입실시간
                </Text>
                <Text
                  variant={"secondary"}
                  size={"sm"}
                  className={"font-semibold"}
                >
                  {watch("joinDate")}
                </Text>
              </div>

              <div className="flex justify-between items-center">
                <Text size={"xl"} className="text-blue-500" bold>
                  이용시간
                </Text>
                <Text size={"xl"} className="text-blue-500" bold>
                  {watch("usageTime")}
                </Text>
              </div>
            </div>
          </div>

          {/* 추가 옵션 섹션 */}
          {/*<div className="flex flex-col gap-4">*/}
          {/*  <Text variant="label" className="text-lg border-b border-gray-100">*/}
          {/*    추가 옵션*/}
          {/*  </Text>*/}

          {/*  <div className="flex flex-col gap-4">*/}
          {/*    <div className="flex items-center gap-3">*/}
          {/*      <Checkbox*/}
          {/*        checked={watch("premiumSnack")}*/}
          {/*        label={"프리미엄 간식"}*/}
          {/*        onCheckedChange={(checked) =>*/}
          {/*          setValue("premiumSnack", checked)*/}
          {/*        }*/}
          {/*      />*/}
          {/*    </div>*/}

          {/*    <div className="flex items-center gap-3">*/}
          {/*      <Checkbox*/}
          {/*        checked={watch("englishMode")}*/}
          {/*        label={"영양제 급여"}*/}
          {/*        onCheckedChange={(checked) =>*/}
          {/*          setValue("englishMode", checked)*/}
          {/*        }*/}
          {/*      />*/}
          {/*    </div>*/}

          {/*    <div className="flex items-center gap-3">*/}
          {/*      <Checkbox*/}
          {/*        checked={watch("playTimeRestriction")}*/}
          {/*        label={"놀이시간 제공"}*/}
          {/*        onCheckedChange={(checked) =>*/}
          {/*          setValue("playTimeRestriction", checked)*/}
          {/*        }*/}
          {/*      />*/}
          {/*    </div>*/}
          {/*  </div>*/}

          {/*  <div className="mt-4 w-1/4">*/}
          {/*    <Button*/}
          {/*      variant="light"*/}
          {/*      size="sm"*/}
          {/*      onClick={() => console.log("저장하기 클릭")}*/}
          {/*    >*/}
          {/*      저장하기*/}
          {/*    </Button>*/}
          {/*  </div>*/}
          {/*</div>*/}
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1">
        <CustomTabs
          items={tabItems}
          activeTab={activeTab}
          onChange={setActiveTab}
          backgroundColor={"white"}
          size={"lg"}
        />
      </div>

      <Button onClick={() => navigate(-1)} size="lg" className="w-full">
        완료
      </Button>
    </div>
  );
};

export default CustomerUsageInfoPage;
