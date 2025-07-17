import { Card, Text, Button } from "@repo/ui";
import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getMyUseGroupRequests, USAGES_REQUEST_STATUS_ENUM } from "@repo/api";
import useHeader from "@/hook/useHeader.ts";
import { House } from "lucide-react";
import { useNavigate } from "react-router";
import { useGroups } from "@/hook/useGroups.ts";
import CustomerAddChat from "@/pages/(customer)/user/chat/components/CustomerAddChat.tsx";

const SKELETON_ARR = [0, 1, 2, 3, 4];

const CustomerChatPage = () => {
  const [isAddChat, setIsAddChat] = useState(false);

  useHeader({
    showBack: true,
    title: isAddChat ? "채팅 추가" : "문의하기", // 상태에 따라 동적 제목
    onBack: isAddChat ? () => setIsAddChat(false) : undefined,
  });

  const navigate = useNavigate();

  const { groups, isLoading } = useGroups();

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

  const handleGroupClick = (chatId: number) => {
    if (!chatId) {
      return; // disabled 상태면 클릭 무시
    }
    navigate(`/customer/chat/detail/id=${chatId}`);
  };

  const handleAddChat = () => {
    setIsAddChat(true);
  };

  if (isAddChat) {
    return (
      <CustomerAddChat open={isAddChat} onClose={() => setIsAddChat(false)} />
    );
  }

  return (
    <article className="flex flex-1 flex-col items-center justify-between mb-6">
      <section className="w-full flex flex-col gap-6 self-stretch">
        <div className="flex flex-col gap-2">
          <div className="flex flex-row-reverse">
            <Text className={"w-100 p-0"} bold onClick={handleAddChat}>
              추가
            </Text>
          </div>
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
                <div className="flex items-center gap-4">
                  <Text className="bg-danger-500 hover:bg-danger-100 text-white rounded-full h-6 w-6 flex items-center justify-center flex-shrink-0 transition-colors">
                    8
                  </Text>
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

export default CustomerChatPage;
