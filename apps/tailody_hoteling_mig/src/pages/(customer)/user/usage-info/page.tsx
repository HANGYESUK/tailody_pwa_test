import * as React from "react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { TabItem } from "@repo/ui";
import { Button, CustomTabs, Input, Modal, Text, toastMessage } from "@repo/ui";
import useHeader from "@/hook/useHeader";
import { useInputError } from "@/hook/useInputError";
import { useNavigate } from "react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  deleteUseGroupRequest,
  getMyInfo,
  getMyUseGroupRequests,
  getNodeCustomerUsing,
  getNodeCustomerUsingDetail,
  patchMyInfo,
  postLogout,
  USAGES_REQUEST_STATUS_ENUM,
} from "@repo/api";
import { House, XIcon } from "lucide-react";
import { calculateDuration } from "@/utils/calculageDuration.ts";
import displayDateTime from "@/utils/displayDateTime.ts";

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
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [selectedUseGroupId, setSelectedUseGroupId] = useState<number>(0);

  useHeader({
    title: "사용자 관리",
    showBack: false,
  });

  const [nodeId, setNodeId] = useState<number | null>(null);

  const {
    data: nodeList,
    refetch: nodeListRefetch,
    isLoading: isNodeListLoading,
  } = useQuery({
    queryKey: ["getNodeCustomerUsing"],
    queryFn: () => getNodeCustomerUsing(),
  });

  const {
    data: nodeDetail,
    refetch: nodeDetailRefetch,
    isLoading: isNodeDetailoading,
  } = useQuery({
    queryKey: ["getNodeCustomerUsing", nodeId],
    queryFn: () =>
      getNodeCustomerUsingDetail({
        pathParams: {
          nodeId: nodeId || -1,
        },
      }),
    enabled: !!nodeId,
  });

  const navigate = useNavigate();

  const { mutateAsync: modifiedMyinfo, isPending: isModifiPending } =
    useMutation({
      mutationFn: patchMyInfo,
      onSuccess: () => {
        toastMessage({
          message: "내 정보 수정 완료",
          type: "success",
        });
      },
      onError: (error) => {
        toastMessage({
          message: "내 정보 수정 실패.",
          type: "error",
        });
      },
    });

  const {
    data: useGroupRequests,
    refetch: useRequestRefetch,
    isLoading: isUseGroupRequestLoading,
  } = useQuery({
    queryKey: ["getMyUseGroupRequests"],
    queryFn: () =>
      getMyUseGroupRequests({
        queryParams: {
          status: USAGES_REQUEST_STATUS_ENUM.PENDING,
        },
      }),
  });

  const {
    mutateAsync: deleteUseGroupRequestMutate,
    isPending: isDeleteUseGroupRequestPending,
  } = useMutation({
    mutationFn: () =>
      deleteUseGroupRequest({
        pathParams: {
          requestId: selectedUseGroupId,
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        setIsConfirmModalOpen(false);
        toastMessage({
          message: "이용신청 취소 성공",
          type: "success",
        });
        useRequestRefetch();
      } else {
        toastMessage({
          message: "이용신청 취소 실패",
          type: "error",
        });
      }
    },
    onError: () => {
      toastMessage({
        message: "이용신청 취소 실패",
        type: "error",
      });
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
    window.location.href = "/customer/login";
  };

  const {
    register,
    setValue,
    watch,
    formState: { errors, isDirty },
    reset,
    handleSubmit,
  } = useForm<FormData>({
    mode: "all",
    defaultValues: {
      joinDate: "-",
      usageTime: "-",
    },
  });

  const { getInputError } = useInputError<FormData>({
    formError: errors,
  });

  const handleSave = async (data: FormData) => {
    await modifiedMyinfo({
      bodyParams: {
        name: data.name,
        emergencyContact: data.emergencyContact,
      },
    });
  };

  useEffect(() => {
    if (nodeDetail?.success && nodeDetail.data) {
      reset({
        name: nodeDetail.data?.usageInfo.userInfo.name,
        phoneNumber: nodeDetail.data.usageInfo.userInfo.phoneNumber,
        emergencyContact: nodeDetail.data.usageInfo.userInfo.phoneNumber,
        joinDate: displayDateTime(nodeDetail.data.usageInfo.checkInTime),
        usageTime: calculateDuration(nodeDetail.data.usageInfo.checkInTime),
      });
    }
  }, [nodeDetail]);

  useEffect(() => {
    if (nodeList?.data && nodeList.data[0] && nodeList.data[0].id) {
      setNodeId(nodeList.data[0].id);
    }
  }, [nodeList]);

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
              disabled={true}
              status={getInputError("phoneNumber")}
              placeholder="휴대전화 번호를 입력해 주세요"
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
            />
          </div>

          <div className="mt-2 w-1/4">
            <Button
              onClick={handleSubmit(handleSave)}
              variant={"light"}
              disabled={!isDirty}
            >
              수정하기
            </Button>
          </div>
          <div>
            <div
              className="w-full text-center font-bold border-red-500 text-red-500 rounded-xl"
              onClick={async () => await logout()}
            >
              로그아웃
            </div>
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

            <div className="flex flex-col gap-6 pb-4 px-4">
              <div className="flex justify-between items-center">
                <Text variant={"secondary"} size={"lg"} bold>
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
                <Text size={"lg"} className="text-blue-500" bold>
                  이용시간
                </Text>
                <Text size={"lg"} className="text-blue-500" bold>
                  {watch("usageTime")}
                </Text>
              </div>
            </div>
          </div>

          {/* 요청 목록 */}
          {useGroupRequests?.data && useGroupRequests?.data?.length > 0 && (
            <div className="flex flex-col gap-4">
              <Text
                variant="label"
                className="text-lg border-b border-gray-100"
              >
                요청 목록
              </Text>

              {useGroupRequests?.data?.map((item) => {
                return (
                  <div className="flex flex-col gap-3 pb-4">
                    <div className="flex items-center justify-start p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                      <div className="flex flex-1 items-center justify-between gap-6">
                        <div className={"flex gap-2 items-center"}>
                          <div>
                            <House width={35} height={35} />
                          </div>
                          <div
                            className={
                              "flex flex-col items-start justify-start gap-2"
                            }
                          >
                            <Text variant="label">{item.groupName}</Text>
                            <Text variant="secondary" size={"sm"}>
                              {item.message}
                            </Text>
                          </div>
                        </div>
                        <div>
                          <XIcon
                            onClick={() => {
                              setSelectedUseGroupId(item.id);
                              setIsConfirmModalOpen(true);
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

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

      {isConfirmModalOpen && (
        <Modal
          open={isConfirmModalOpen}
          onOpenChange={() => setIsConfirmModalOpen(false)}
          showCloseIcon={false}
          customSize={true}
          width="80vw"
          height="20vh"
          maxWidth="1200px"
          maxHeight="90vh"
          primaryButton={
            <Button
              variant={"destructive"}
              className="w-full"
              onClick={async () => {
                await deleteUseGroupRequestMutate();
              }}
            >
              취소하기
            </Button>
          }
          secondaryButton={
            <Button
              variant={"secondary"}
              className="w-full"
              onClick={() => setIsConfirmModalOpen(false)}
            >
              닫기
            </Button>
          }
        >
          <div className="w-full h-full flex items-center justify-center p-4">
            <Text variant="label" className="text-center">
              이용 요청을 취소하시겠습니까?
            </Text>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default CustomerUsageInfoPage;
