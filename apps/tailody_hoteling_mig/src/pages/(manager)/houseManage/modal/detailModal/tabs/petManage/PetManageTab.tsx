import { Badge, Button, Card, Checkbox, Text, toastMessage } from "@repo/ui";
import React, { useMemo, useState } from "react";
import ImageCard from "@/components/common/ImageCard.tsx";
import { useGroups } from "@/hook/useGroups.ts";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getNodeDetailByGroupId, postHouseCheckout } from "@repo/api";
import { useNavigate } from "react-router";

interface PetManageTabProps {
  nodeId: number;
}

const PetManageTab = ({ nodeId }: PetManageTabProps) => {
  const { selectedGroup } = useGroups();

  const [isCheckoutConfirmed, setIsCheckoutConfirmed] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: nodeDetail, isLoading: isNodeDetailLoading } = useQuery({
    queryKey: ["getNodeDetailByGroupId", nodeId, selectedGroup],
    queryFn: () =>
      getNodeDetailByGroupId({
        pathParams: { nodeId },
        queryParams: { groupId: selectedGroup?.id || -1 },
      }),
    enabled: selectedGroup?.id !== undefined,
  });

  const petInfo = useMemo(() => {
    return nodeDetail?.data?.usageInfo?.pet;
  }, [nodeDetail]);

  const userInfo = useMemo(() => {
    return nodeDetail?.data?.usageInfo?.userInfo;
  }, [nodeDetail]);

  const isUsaged = useMemo(() => {
    return !!nodeDetail?.data?.usageInfo;
  }, [nodeDetail]);

  const {
    mutateAsync: postHouseCheckoutMutate,
    isPending: isPostHouseCheckoutPending,
  } = useMutation({
    mutationFn: () =>
      postHouseCheckout({
        pathParams: {
          groupId: selectedGroup?.id || -1,
        },
        bodyParams: {
          usageIds:
            isUsaged && !!nodeDetail?.data?.usageInfo?.id
              ? [nodeDetail?.data?.usageInfo?.id]
              : [],
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        queryClient.refetchQueries();
        navigate("/house-manage");
        toastMessage({
          message: "퇴실 처리 성공",
          type: "success",
        });
      } else {
        toastMessage({
          message: "퇴실 처리 실패",
          type: "error",
        });
      }
    },
    onError: () => {
      toastMessage({
        message: "퇴실 처리 중 오류가 발생했습니다",
        type: "error",
      });
    },
  });

  const handleCheckboxChange = (checked: boolean) => {
    setIsCheckoutConfirmed(checked);
  };

  // 퇴실 처리 확인
  const handleCheckoutClick = () => {
    // 체크박스가 체크되어 있을 때만 API 호출
    if (isCheckoutConfirmed) {
      postHouseCheckoutMutate();
    }
  };

  const formatDateTime = (isoString: string): string => {
    try {
      // UTC 기준임을 명시하기 위해 'Z' 추가 (없는 경우)
      const date = new Date(isoString);
      // 유효한 날짜인지 확인
      if (isNaN(date.getTime())) {
        throw new Error("Invalid date string");
      }

      // UTC 시간에 9시간을 더해서 한국 시간으로 변환
      const kstDate = new Date(date.getTime() + 9 * 60 * 60 * 1000);

      // 한국 시간 기준으로 날짜/시간 정보 추출
      const year = kstDate.getFullYear();
      const month = String(kstDate.getMonth() + 1).padStart(2, "0");
      const day = String(kstDate.getDate()).padStart(2, "0");
      const hours = String(kstDate.getHours()).padStart(2, "0");
      const minutes = String(kstDate.getMinutes()).padStart(2, "0");

      return `${year}-${month}-${day} ${hours}:${minutes}`;
    } catch (error) {
      console.error("Date formatting error:", error);
      return "Invalid Date";
    }
  };

  const calculateDuration = (
    startIsoString: string,
    endIsoString?: string,
  ): string => {
    try {
      // UTC 기준임을 명시하기 위해 'Z' 추가 (없는 경우)
      const startUtcString = startIsoString.endsWith("Z")
        ? startIsoString
        : startIsoString + "Z";
      const startDate = new Date(startUtcString);

      // 종료 시간이 없으면 현재 시간을 사용
      let endDate: Date;
      if (endIsoString) {
        const endUtcString = endIsoString.endsWith("Z")
          ? endIsoString
          : endIsoString + "Z";
        endDate = new Date(endUtcString);
      } else {
        endDate = new Date();
      }

      // 유효한 날짜인지 확인
      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        throw new Error("Invalid date string");
      }

      // 시간 차이를 밀리초로 계산 (UTC 기준 데이터이므로 그대로 계산)
      const diffMs = endDate.getTime() - startDate.getTime();

      // 음수인 경우 (종료 시간이 시작 시간보다 이전)
      if (diffMs < 0) {
        return "0분";
      }

      // 밀리초를 시간과 분으로 변환
      const diffMinutes = Math.floor(diffMs / (1000 * 60));
      const hours = Math.floor(diffMinutes / 60);
      const minutes = diffMinutes % 60;

      // 결과 문자열 생성
      if (hours > 0 && minutes > 0) {
        return `${hours}시간 ${minutes}분`;
      } else if (hours > 0) {
        return `${hours}시간`;
      } else if (minutes > 0) {
        return `${minutes}분`;
      } else {
        return "0분";
      }
    } catch (error) {
      console.error("Duration calculation error:", error);
      return "Invalid Duration";
    }
  };

  return (
    <div className="flex-col gap-2 min-h-full">
      {/* 상단 좌측: 현재 입실 반려동물 */}
      <Card className="p-6 mb-6" isLoading={isNodeDetailLoading}>
        <div className="flex items-stretch justify-between gap-6">
          <div className={"flex-1"}>
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1">
                <Text variant="label" size="lg">
                  현재 입실 반려동물
                </Text>
              </div>
              <div>
                <Button variant="secondary" size="sm">
                  하우스 변경
                </Button>
              </div>
            </div>

            {isUsaged ? (
              <div className="flex-1 px-4 pb-2 min-h-0 overflow-y-auto">
                <div className="text-center">
                  <div className="relative mx-auto pb-4 flex items-center justify-start gap-2 border-b border-gray-100">
                    <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg flex-shrink-0">
                      {petInfo?.profileImageUrl ? (
                        <ImageCard
                          imageClassName="w-[115px] h-[115px]"
                          image={petInfo?.profileImageUrl}
                        />
                      ) : (
                        <span className="text-2xl">🐕</span>
                      )}
                    </div>
                    <div className="flex-col gap-1 items-center justify-start">
                      <div>
                        <Text size="sm" bold className="mb-4">
                          {petInfo?.name}
                        </Text>
                      </div>
                      <div>
                        <Text variant="secondary" size="sm">
                          {petInfo?.name}
                        </Text>
                      </div>
                      <Badge
                        status={`${nodeDetail?.data?.usageInfo?.checkInTime ? "success" : "error"}`}
                      >
                        {nodeDetail?.data?.usageInfo?.checkInTime
                          ? "정상"
                          : "비정상"}
                      </Badge>
                    </div>
                  </div>

                  <div className="my-2 px-4 text-left">
                    <div className="flex justify-between gap-2">
                      <div className="flex-col flex-1 justify-start items-center">
                        <div>
                          <Text size="sm" className="text-gray-600">
                            입실시간
                          </Text>
                        </div>
                        <div>
                          <Text size="sm" bold>
                            {formatDateTime(
                              nodeDetail?.data?.usageInfo?.checkInTime || "",
                            )}
                          </Text>
                        </div>
                      </div>
                      <div className="flex-col justify-start bg-blue-50 rounded-lg p-1">
                        <div>
                          <Text size="xs" className="text-blue-600 mb-1">
                            이용 시간
                          </Text>
                        </div>
                        <div>
                          <Text size="xl" bold className="text-blue-700">
                            {calculateDuration(
                              nodeDetail?.data?.usageInfo?.checkInTime || "",
                            )}
                          </Text>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="mb-3 flex items-center gap-2">
                      <Checkbox
                        label={"      퇴실 진행전 확인 완료"}
                        checked={isCheckoutConfirmed}
                        onCheckedChange={(checked) => {
                          if (typeof checked === "boolean") {
                            handleCheckboxChange(checked);
                          }
                        }}
                      />
                    </div>
                    <div className="flex gap-3 w-1/4">
                      <Button
                        size="sm"
                        className="flex-1"
                        variant="destructive"
                        onClick={handleCheckoutClick}
                        isLoading={isPostHouseCheckoutPending}
                      >
                        퇴실 처리
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={
                  "flex-col  justify-center items-center h-full w-full"
                }
              >
                <div className={"flex-1 h-full w-full text-center"}>
                  <Text className="text-gray-500" bold>
                    데이터가 없습니다.
                  </Text>
                </div>
              </div>
            )}
          </div>
          <div className={"flex-1 flex flex-col items-stretch"}>
            <div className="flex justify-end items-center mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <Text size="sm" className="text-gray-500">
                  데이터 업데이트 - 1분전
                </Text>
              </div>
            </div>

            <div className="flex-1 bg-gray-300 rounded-xl flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="w-16 h-16 bg-gray-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 002 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <Text size="sm" bold className="mb-1">
                    네트워크 연결 오류
                  </Text>
                </div>
                <div>
                  <Text size="xs">동영상이 로딩되지 않습니다</Text>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className={"flex items-stretch justify-between gap-6"}>
        {/* 하단 좌측: 사용자 정보 */}
        <Card className="p-6 flex-1 h-full" isLoading={isNodeDetailLoading}>
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1">
              <Text variant="label" size="lg">
                사용자 정보
              </Text>
            </div>
            <div>
              <Button variant="secondary" size="sm">
                사용자 관리로 이동
              </Button>
            </div>
          </div>

          <div>
            {isUsaged ? (
              <div>
                <div className="flex items-center gap-4 pb-4 border-b border-gray-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👤</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <Text size="lg" bold>
                      {userInfo?.name}
                    </Text>
                    <Text size="sm" className="text-gray-600">
                      {userInfo?.email}
                    </Text>
                  </div>
                </div>

                <div className={"flex flex-col gap-2 mt-2"}>
                  <div className="flex justify-between">
                    <Text size="sm" className="text-gray-600">
                      비상연락처
                    </Text>
                    <Text size="sm" bold>
                      {userInfo?.phoneNumber ? userInfo?.phoneNumber : "-"}
                    </Text>
                  </div>

                  <div className="flex justify-between">
                    <Text size="sm" className="text-gray-600">
                      총 이용 횟수
                    </Text>
                    <Text size="sm" bold>
                      1
                    </Text>
                  </div>

                  <div className="flex flex-col gap-1">
                    <Text size="sm" className="text-gray-600">
                      주소
                    </Text>
                    <Text size="sm" bold>
                      {userInfo?.locale}
                    </Text>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className={
                  "flex-col min-h-265  justify-center items-center h-full w-full"
                }
              >
                <div className={"flex-1 h-full w-full text-center"}>
                  <Text className="text-gray-500" bold>
                    데이터가 없습니다.
                  </Text>
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* 하단 우측: 보관 물품 */}
        <Card
          className="p-4 flex-1 flex flex-col max-h-full overflow-hidden"
          isLoading={isNodeDetailLoading}
        >
          <div className="flex justify-between items-center mb-6">
            <div className="flex-1">
              <Text variant="label" size="lg">
                보관 물품
              </Text>
            </div>
            <div>
              <Button variant="secondary" size="sm">
                사용자 관리로 이동
              </Button>
            </div>
          </div>

          {/*{isUsaged ? (*/}
          {/*    <div className="flex-1 min-h-0 overflow-y-auto">*/}
          {/*      <div className="space-y-3">*/}
          {/*        {mockStoredItems.map((item) => (*/}
          {/*            <div*/}
          {/*                key={item.id}*/}
          {/*                className="flex items-start gap-3 pb-3 border-b border-gray-100 last:border-b-0"*/}
          {/*            >*/}
          {/*              <div*/}
          {/*                  className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center flex-shrink-0">*/}
          {/*                <span className="text-sm">📦</span>*/}
          {/*              </div>*/}

          {/*              <div className="flex-1 min-w-0">*/}
          {/*                <div className="flex items-center justify-between mb-1">*/}
          {/*                  <Text size="xs" bold>*/}
          {/*                    {item.name}*/}
          {/*                  </Text>*/}
          {/*                  <Text size="xs" className="text-gray-600">*/}
          {/*                    수량: {item.count}*/}
          {/*                  </Text>*/}
          {/*                </div>*/}

          {/*                <Text size="xs" className="text-gray-600 mb-1">*/}
          {/*                  {item.category}*/}
          {/*                </Text>*/}

          {/*                {item.description && (*/}
          {/*                    <Text*/}
          {/*                        size="xs"*/}
          {/*                        className="text-gray-500 leading-relaxed"*/}
          {/*                    >*/}
          {/*                      {item.description}*/}
          {/*                    </Text>*/}
          {/*                )}*/}
          {/*              </div>*/}
          {/*            </div>*/}
          {/*        ))}*/}
          {/*      </div>*/}

          {/*      <div className="mt-3 p-3 bg-gray-50 rounded-lg flex-shrink-0">*/}
          {/*        <Text size="xs" className="text-gray-600 leading-relaxed">*/}
          {/*          특이사항*/}
          {/*        </Text>*/}
          {/*        <Text size="xs" className="text-gray-800 mt-1 leading-relaxed">*/}
          {/*          각종 아침 9시, 저녁 7시에 1회식 먹이기. 노란쪽 간특은*/}
          {/*          취침시간에 제공, 간식은 훈련 후에만 소량 제공.*/}
          {/*        </Text>*/}
          {/*      </div>*/}
          {/*    </div>*/}
          {/*) : (*/}
          {/*    <div*/}
          {/*        className={"flex-col  justify-center items-center h-full w-full"}*/}
          {/*    >*/}
          {/*      <div className={"flex-1 h-full w-full text-center"}>*/}
          {/*        <Text className="text-gray-500" bold>*/}
          {/*          데이터가 없습니다.*/}
          {/*        </Text>*/}
          {/*      </div>*/}
          {/*    </div>*/}
          {/*)}*/}
          <div
            className={"flex-col  justify-center items-center h-full w-full"}
          >
            <div className={"flex-1 h-full w-full text-center"}>
              <Text className="text-gray-500" bold>
                데이터가 없습니다.
              </Text>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PetManageTab;
