import { Card, Text, Button } from "@repo/ui";
import React, { useMemo } from "react";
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

interface CustomerAddChatProps {
  open: boolean;
  onClose: () => void;
}

const CustomerAddChat = ({ open, onClose }: CustomerAddChatProps) => {
  const navigate = useNavigate();

  const { groups, isLoading } = useAllGroups();

  const {
    data: myUseGroupRequests,
    refetch: myUseRequestRefetch,
    isLoading: isMyUseGroupRequestLoading,
  } = useQuery({
    queryKey: ["getMyUseGroupRequests", open, onClose],
    queryFn: () =>
      getMyUseGroupRequests({
        queryParams: {
          status: USAGES_REQUEST_STATUS_ENUM.PENDING,
        },
      }),
  });

  // 각 그룹의 disabled 상태를 결정하는 로직
  const groupsWithDisabledState = useMemo(() => {
    if (!myUseGroupRequests?.data) {
      return groups.map((group) => ({ ...group, disabled: false }));
    }

    const pendingGroupIds = new Set(
      myUseGroupRequests.data.map((request) => request.groupId),
    );

    return groups.map((group) => ({
      ...group,
      disabled: pendingGroupIds.has(group.id),
    }));
  }, [groups, myUseGroupRequests]);

  const handleGroupClick = (groupId: number) => {
    if (!groupId) {
      return; // disabled 상태면 클릭 무시
    }
    navigate(`/customer/chat/detail?groupId=${groupId}`);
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
                className={`flex items-center justify-start p-4 rounded-xl transition-colors`}
                onClick={() => handleGroupClick(item.id)}
              >
                <div className="flex flex-1 items-center justify-start gap-6">
                  <div>
                    <House width={35} height={35} />
                  </div>
                  <div>
                    <div
                      className={
                        "flex flex-col items-start justify-start gap-2"
                      }
                    >
                      <Text className={`font-semibold`} bold>
                        {item.name}
                      </Text>
                      <div className="flex items-center justify-between gap-2">
                        <Text variant="secondary" size={"sm"}>
                          {item.description}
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

export default CustomerAddChat;
