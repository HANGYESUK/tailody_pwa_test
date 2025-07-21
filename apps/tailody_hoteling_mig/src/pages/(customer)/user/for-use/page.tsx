import { Card, Text } from "@repo/ui";
import React, { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getGroups,
  getMyUseGroupRequests,
  USAGES_REQUEST_STATUS_ENUM,
} from "@repo/api";
import useHeader from "@/hook/useHeader.ts";
import { House } from "lucide-react";
import { useNavigate } from "react-router";
import { useAllGroups } from "@/hook/useAllGroups.ts";

const SKELETON_ARR = [0, 1, 2, 3, 4];

const CustomerForUsePage = () => {
  useHeader({ showBack: true, title: "이용 신청하기" });

  const navigate = useNavigate();

  const {
    data: myUseGroupRequests,
    refetch: myUseRequestRefetch,
    isLoading: isMyUseGroupRequestLoading,
  } = useQuery({
    queryKey: ["getMyUseGroupRequests"],
    queryFn: () =>
      getMyUseGroupRequests({
        queryParams: {
          status: USAGES_REQUEST_STATUS_ENUM.PENDING,
        },
      }),
  });

  const { groups, isLoading } = useAllGroups();

  // 각 그룹의 disabled 상태를 결정하는 로직
  const groupsWithDisabledState = useMemo(() => {
    if (!myUseGroupRequests?.data) {
      return groups?.map((group) => ({ ...group, disabled: false }));
    }

    const pendingGroupIds = new Set(
      myUseGroupRequests.data.map((request) => request.groupId),
    );

    return groups?.map((group) => ({
      ...group,
      disabled: pendingGroupIds.has(group.id),
    }));
  }, [groups, myUseGroupRequests]);

  const handleGroupClick = (group: any) => {
    if (group.disabled) {
      return; // disabled 상태면 클릭 무시
    }
    navigate(`/customer/for-use/detail?id=${group.id}`);
  };

  return (
    <article className="flex flex-1 flex-col items-center justify-between mb-6">
      <section className="w-full flex flex-col gap-6 self-stretch">
        <div className="flex flex-col gap-2">
          {isLoading || isMyUseGroupRequestLoading ? (
            SKELETON_ARR.map((item) => (
              <Card key={item} className={"w-full"} isLoading={true} />
            ))
          ) : groupsWithDisabledState.length > 0 ? (
            groupsWithDisabledState.map((item) => (
              <div
                key={item.id}
                className={`flex items-center justify-start p-4 border border-gray-200 rounded-xl transition-colors ${
                  item.disabled
                    ? "bg-gray-100 cursor-not-allowed opacity-60"
                    : "hover:bg-gray-50 cursor-pointer"
                }`}
                onClick={() => handleGroupClick(item)}
              >
                <div className="flex flex-1 items-center justify-start gap-6">
                  <div>
                    <House
                      width={35}
                      height={35}
                      className={item.disabled ? "text-gray-400" : ""}
                    />
                  </div>
                  <div>
                    <div
                      className={
                        "flex flex-col items-start justify-start gap-2"
                      }
                    >
                      <Text
                        variant="label"
                        className={item.disabled ? "text-gray-400" : ""}
                      >
                        {item.name}
                      </Text>
                      <div className="flex items-center justify-between gap-2">
                        <Text
                          variant="secondary"
                          size={"sm"}
                          className={item.disabled ? "text-gray-400" : ""}
                        >
                          {item.description}
                        </Text>
                        <Text
                          variant="secondary"
                          size={"xs"}
                          className={"text-gray-400"}
                        >
                          {item.disabled && " (신청 대기 중)"}
                        </Text>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <Text variant={"secondary"}>사용가능한 지점이 없습니다.</Text>
          )}
        </div>
      </section>
    </article>
  );
};

export default CustomerForUsePage;
