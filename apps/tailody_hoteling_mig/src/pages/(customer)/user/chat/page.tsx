import { Card, Text, Button } from "@repo/ui";
import React, { useMemo, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getCustomerRooms,
  getMyUseGroupRequests,
  postCreateCustomerChatRoom,
  putMarkAsRead,
  USAGES_REQUEST_STATUS_ENUM,
} from "@repo/api";
import useHeader from "@/hook/useHeader.ts";
import { House } from "lucide-react";
import { useNavigate } from "react-router";
import { useGroups } from "@/hook/useGroups.ts";
import CustomerAddChat from "@/pages/(customer)/user/chat/components/CustomerAddChat.tsx";

const SKELETON_ARR = [0, 1, 2, 3, 4];

const CustomerChatPage = () => {
  const [isAddChat, setIsAddChat] = useState(false);

  const { isLoading, getGroupById } = useGroups();
  const [page, setPage] = useState(0);

  useHeader({
    showBack: true,
    title: isAddChat ? "채팅 추가" : "문의하기", // 상태에 따라 동적 제목
    onBack: isAddChat ? () => setIsAddChat(false) : undefined,
  });

  const navigate = useNavigate();

  const {
    data: customersChatRoom,
    refetch: customerChatRoomRefetch,
    isLoading: isCustomerChatLoading,
  } = useQuery({
    queryKey: ["getCustomerRooms"],
    queryFn: () =>
      getCustomerRooms({
        queryParams: {
          page: page,
          size: 10,
        },
      }),
  });

  // 채팅방 생성 mutation
  const { mutateAsync: putChatRead, isPending: isPutChatReadPending } =
    useMutation({
      mutationFn: (roomId: number) =>
        putMarkAsRead({
          pathParams: { roomId: roomId },
        }),
    });

  const handleGroupClick = async (groupId: number, chatRoomId: number) => {
    if (!chatRoomId && !groupId) {
      return; // disabled 상태면 클릭 무시
    }
    await putChatRead(chatRoomId);
    navigate(
      `/customer/chat/detail?groupId=${groupId}&chatRoomId=${chatRoomId}`,
    );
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
          {isLoading || isCustomerChatLoading ? (
            SKELETON_ARR.map((item) => (
              <Card key={item} className={"w-full"} isLoading={true} />
            ))
          ) : customersChatRoom?.data &&
            customersChatRoom?.data?.content?.length > 0 ? (
            customersChatRoom?.data.content.map((item) => {
              const groupName = getGroupById(item.groupId)?.name;
              return (
                <div
                  key={item.id}
                  className={`flex items-center justify-start p-4 rounded-xl transition-colors`}
                  onClick={() => handleGroupClick(item.groupId, item.id)}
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
                          {groupName}
                        </Text>
                        <div className="flex items-center justify-between gap-2">
                          <Text variant="secondary" size={"sm"}>
                            {item.lastMessageContent}
                          </Text>
                        </div>
                      </div>
                    </div>
                  </div>
                  {!!item.unreadCount && (
                    <div className="flex items-center gap-4">
                      <Text className="bg-danger-500 hover:bg-danger-100 text-white rounded-full h-6 w-6 flex items-center justify-center flex-shrink-0 transition-colors">
                        {item.unreadCount}
                      </Text>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div>
              <Text variant={"secondary"}>문의한 지점이 없습니다.</Text>
            </div>
          )}
        </div>
      </section>
    </article>
  );
};

export default CustomerChatPage;
