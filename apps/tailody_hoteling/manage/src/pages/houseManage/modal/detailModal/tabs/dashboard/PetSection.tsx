import { Badge, Button, Card, Checkbox, Text, toastMessage } from "@repo/ui";
import ImageCard from "@/components/common/ImageCard.tsx";
import * as React from "react";
import { useState } from "react";
import { PetInfo } from "@repo/api/@types/admin/user.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { postHouseCheckout } from "@repo/api";
import { useNavigate } from "react-router";

interface PetSectionProps extends PetInfo {
  isUsaged: boolean;
  usageIds?: number[];
  checkInTime?: string;
  isLoading: boolean;
  onClickRightBtn?: () => void;
  groupId: string;
}

const PetSection = ({
  isUsaged,
  usageIds,
  profileImageUrl,
  name,
  checkInTime,
  isLoading,
  onClickRightBtn,
  groupId,
}: PetSectionProps) => {
  const [isCheckoutConfirmed, setIsCheckoutConfirmed] = useState(false);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    mutateAsync: postHouseCheckoutMutate,
    isPending: isPostHouseCheckoutPending,
  } = useMutation({
    mutationFn: () =>
      postHouseCheckout({
        pathParams: {
          groupId: groupId,
        },
        bodyParams: {
          usageIds: usageIds,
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

  // TODO 이 함수를 가져다 사용하는곳이 많아 util로 작성 필요 25.06.02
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

  // TODO 이 함수를 가져다 사용하는곳이 많아 util로 작성 필요 25.06.02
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

  // 퇴실 처리 확인
  const handleCheckoutClick = () => {
    // 체크박스가 체크되어 있을 때만 API 호출
    if (isCheckoutConfirmed) {
      postHouseCheckoutMutate();
    }
  };

  // 체크박스 변경 핸들러
  const handleCheckboxChange = (checked: boolean) => {
    setIsCheckoutConfirmed(checked);
  };

  return (
    <>
      <Card className="flex flex-col h-full" isLoading={isLoading}>
        <div className="p-4 pb-2 flex-shrink-0">
          <Text variant="label" size="lg" className="mb-4">
            현재 입실 반려동물
          </Text>
        </div>

        {isUsaged ? (
          <>
            <div className="flex-1 px-4 pb-2 min-h-0 overflow-y-auto">
              <div className="text-center">
                <div className="relative mx-auto pb-4 flex items-center justify-start gap-2 border-b border-gray-100">
                  <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center border-4 border-white shadow-lg flex-shrink-0">
                    {profileImageUrl ? (
                      <ImageCard
                        imageClassName="w-[115px] h-[115px]"
                        image={profileImageUrl}
                      />
                    ) : (
                      <span className="text-2xl">🐕</span>
                    )}
                  </div>
                  <div className="flex-col gap-1 items-center justify-start">
                    <div>
                      <Text size="sm" bold className="mb-4">
                        {name}
                      </Text>
                    </div>
                    <div>
                      <Text variant="secondary" size="sm">
                        {name}
                      </Text>
                    </div>
                    <Badge status={`${checkInTime ? "success" : "error"}`}>
                      {checkInTime ? "정상" : "비정상"}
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
                          {formatDateTime(checkInTime || "")}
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
                          {calculateDuration(checkInTime || "")}
                        </Text>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 pt-2 flex-shrink-0">
              {/* 퇴실 확인 체크박스 */}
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

              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="flex-1"
                  variant="destructive"
                  disabled={!isCheckoutConfirmed}
                  onClick={handleCheckoutClick}
                  isLoading={isPostHouseCheckoutPending}
                >
                  퇴실 처리
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="flex-1"
                  onClick={onClickRightBtn}
                >
                  상세 보기
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div
            className={"flex-col  justify-center items-center h-full w-full"}
          >
            <div className={"flex-1 h-full w-full text-center"}>
              <Text className="text-gray-500" bold>
                데이터가 없습니다.
              </Text>
            </div>
          </div>
        )}
      </Card>
    </>
  );
};

export default PetSection;
