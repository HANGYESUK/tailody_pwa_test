import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Button, Card, Select, Text, toastMessage } from "@repo/ui";
import { useInfiniteQuery, useMutation, useQuery } from "@tanstack/react-query";
import {
  CHAT_CONTENT_TYPE,
  CHAT_MESSAGE_TYPE,
  getManagerRooms,
  getMessages,
  GetMessagesResponseContent,
  getUserListByGroupId,
  MEMBER_ROLE_ENUM,
  postCreateManagerChatRoom,
  putMarkAsRead,
} from "@repo/api";
import { useAllGroups } from "@/hook/useAllGroups.ts";
import convertStringToDate from "@/utils/convertStringToDate.ts";
import ManagerChatDetail from "@/pages/(manager)/(user)/chatManage/components/ChatDetail.tsx";
import { ChatMessage } from "@/stores/connectionStore.ts";
import { useRoomConnection } from "@/context/ConnectionContext.tsx";

const ManagerChatManagePage = () => {
  const { selectedGroup } = useAllGroups();
  const [selectRoomId, setSelectRoomId] = useState<number | null>(null);
  const [apiMessages, setApiMessages] = useState<ChatMessage[]>([]);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isUserAtTop, setIsUserAtTop] = useState(false);

  // 스크롤 감지를 위한 ref
  const chatListRef = useRef<HTMLDivElement>(null);

  const { getGroupById } = useAllGroups();

  const chatRoomName = useMemo(() => {
    if (selectedGroup?.id) {
      return getGroupById(selectedGroup.id)?.name;
    }
    return "-";
  }, [selectedGroup?.id, getGroupById]);

  // useInfiniteQuery로 메시지 조회 (무한 스크롤)
  const {
    data: roomMessages,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isMessagesLoading,
    refetch: messagesRefetch,
  } = useInfiniteQuery({
    queryKey: ["getChatMessages", selectRoomId],
    queryFn: ({ pageParam = 0 }) => {
      console.log(
        `[API] 메시지 조회 - roomId: ${selectRoomId}, page: ${pageParam}`,
      );
      return getMessages({
        pathParams: { roomId: selectRoomId },
        queryParams: { page: pageParam, size: 20 },
      });
    },
    enabled: !!selectRoomId,
    retry: 3,
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.success && lastPage.data?.content) {
        const currentPage = allPages.length - 1;
        const hasMore = lastPage.data.content.length === 20;
        console.log(
          `[API] getNextPageParam - currentPage: ${currentPage}, hasMore: ${hasMore}`,
        );
        return hasMore ? currentPage + 1 : undefined;
      }
      return undefined;
    },
  });

  // 채팅방 목록도 useInfiniteQuery로 변경
  const {
    data: managerChatRoomsData,
    fetchNextPage: fetchNextChatRoomPage,
    hasNextPage: hasNextChatRoomPage,
    isFetchingNextPage: isFetchingNextChatRoomPage,
    isLoading: isManagerChatLoading,
    refetch: managerChatRoomRefetch,
  } = useInfiniteQuery({
    queryKey: ["getManagerRooms", selectedGroup?.id],
    queryFn: ({ pageParam = 0 }) => {
      console.log(
        `[API] 채팅방 목록 조회 - groupId: ${selectedGroup?.id}, page: ${pageParam}`,
      );
      return getManagerRooms({
        queryParams: {
          groupId: selectedGroup?.id,
          page: pageParam,
          size: 10,
        },
      });
    },
    enabled: !!selectedGroup?.id,
    retry: 3,
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.success && lastPage.data?.content) {
        const currentPage = allPages.length - 1;
        const hasMore = lastPage.data.content.length === 10;
        console.log(
          `[API] 채팅방 getNextPageParam - currentPage: ${currentPage}, hasMore: ${hasMore}`,
        );
        return hasMore ? currentPage + 1 : undefined;
      }
      return undefined;
    },
  });

  // 채팅방 목록 데이터 평탄화
  const managerChatRooms = useMemo(() => {
    if (!managerChatRoomsData?.pages) return null;

    const allContent = managerChatRoomsData.pages.flatMap((page) =>
      page.success && page.data?.content ? page.data.content : [],
    );

    const firstPage = managerChatRoomsData.pages[0];
    const totalElements =
      firstPage?.success && firstPage.data ? firstPage.data.totalElements : 0;

    return {
      data: {
        content: allContent,
        totalElements,
      },
    };
  }, [managerChatRoomsData]);

  // Context를 통한 연결 관리 - useRoomConnection 사용
  const { connectionStatus, showConnectionError, isConnected, reconnect } =
    useRoomConnection({
      roomId: selectRoomId,
      onMessageReceived: useCallback(
        async (message: ChatMessage) => {
          console.log(`[COMPONENT] 새 메시지 수신:`, message);
          console.log(`[COMPONENT] 현재 selectRoomId: ${selectRoomId}`);

          // 채팅방 목록 새로고침 (항상 실행)
          await managerChatRoomRefetch();

          // 현재 방의 메시지인 경우 메시지 refetch
          if (selectRoomId) {
            console.log(`[COMPONENT] 현재 방의 메시지이므로 refetch 실행`);
            setApiMessages((prev) => {
              return [
                ...prev,
                {
                  id: message.id,
                  chatRoomId: selectRoomId,
                  senderId: message.senderId,
                  content: message.content,
                  contentType: CHAT_CONTENT_TYPE.TEXT,
                  messageType: CHAT_MESSAGE_TYPE.NORMAL,
                  createdAt: message.createdAt,
                },
              ];
            });
            await putChatRead(selectRoomId);
          } else {
            console.log(`[COMPONENT] 다른 방의 메시지이므로 refetch 하지 않음`);
          }
        },
        [selectRoomId, apiMessages, managerChatRoomRefetch],
      ),
    });

  // 메시지 병합
  const allMessages: ChatMessage[] = useMemo(() => {
    const apiMsgs = apiMessages.map((msg) => ({
      ...msg,
      id: msg.id,
    }));

    console.log(`[COMPONENT] API 메시지: ${apiMsgs.length}개`);

    const messageMap = new Map();
    apiMsgs.forEach((msg) => {
      messageMap.set(msg.id, msg);
    });

    const sortedMessages = Array.from(messageMap.values()).sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );

    console.log(`[COMPONENT] 최종 메시지: ${sortedMessages.length}개`);
    return sortedMessages;
  }, [apiMessages]);

  // 폼 상태
  const [formData, setFormData] = useState({
    userId: "",
    message: "",
  });

  // 폼 초기화
  const resetForm = useCallback(() => {
    setFormData({
      userId: "",
      message: "",
    });
  }, []);

  const isChatVisible = useMemo(() => {
    return !!selectedGroup?.id && !!selectRoomId;
  }, [selectedGroup?.id, selectRoomId]);

  // 사용자 목록 조회
  const {
    data: userList,
    refetch: userListRefetch,
    isLoading: isUserListLoading,
  } = useQuery({
    queryKey: ["getUserListByGroupId", selectedGroup?.id],
    queryFn: () =>
      getUserListByGroupId({
        pathParams: {
          groupId: selectedGroup?.id || 0,
        },
        queryParams: {
          role: MEMBER_ROLE_ENUM.CUSTOMER,
        },
      }),
    enabled: !!selectedGroup?.id,
  });

  const userSelectOption = useMemo(() => {
    return (
      userList?.data?.map((item) => ({
        label: item.userName,
        value: item.userId,
      })) || []
    );
  }, [userList]);

  // 채팅방 생성 mutation
  const {
    mutateAsync: createChatRoomMutate,
    isPending: isCreateChatRoomPending,
  } = useMutation({
    mutationFn: ({
      groupId,
      customerId,
    }: {
      groupId: number;
      customerId: string;
    }) =>
      postCreateManagerChatRoom({
        bodyParams: { groupId: groupId, customerId },
      }),
    onSuccess: (result) => {
      if (result.success && result?.data?.id) {
        setIsFormVisible(false);
        setSelectRoomId(result.data.id);
        managerChatRoomRefetch();
      }
    },
    onError: (error) => {
      console.error("채팅방 생성 실패:", error);
      toastMessage({
        message: "채팅방 생성에 실패했습니다.",
        type: "error",
      });
    },
  });

  // 채팅방 읽기
  const { mutateAsync: putChatRead, isPending: isPutChatReadPending } =
    useMutation({
      mutationFn: (roomId: number) =>
        putMarkAsRead({
          pathParams: { roomId: roomId },
        }),
      onSuccess: (data) => {
        if (data.success) {
          managerChatRoomRefetch();
        }
      },
    });

  // 폼 저장
  const handleSave = useCallback(async () => {
    if (!formData.userId) {
      toastMessage({
        message: "고객을 선택해주세요",
        type: "error",
      });
      return;
    }

    try {
      if (selectedGroup?.id && formData.userId) {
        await createChatRoomMutate({
          groupId: selectedGroup.id,
          customerId: formData.userId,
        });
      }
    } catch (error) {
      console.error("Create failed:", error);
    }
  }, [formData.userId, selectedGroup?.id, createChatRoomMutate]);

  // 취소
  const handleCancel = useCallback(() => {
    setIsFormVisible(false);
    resetForm();
  }, [resetForm]);

  // 추가 버튼 클릭
  const handleAddClick = useCallback(() => {
    resetForm();
    setIsFormVisible(true);
    setSelectRoomId(null);
  }, [resetForm]);

  // 채팅목록 클릭
  const handleChatClick = useCallback(
    async (chatRoomId: number, customerId: string) => {
      console.log(
        `[COMPONENT] 채팅방 클릭 - roomId: ${chatRoomId}, customerId: ${customerId}`,
      );

      if (isFormVisible) {
        setIsFormVisible(false);
      }
      await putChatRead(chatRoomId);
      setSelectRoomId(chatRoomId);
    },
    [isFormVisible, putChatRead],
  );

  // 메시지 API 결과 처리
  useEffect(() => {
    if (roomMessages?.pages) {
      const allAPIMessages = roomMessages.pages.flatMap((page) =>
        page.success && page.data?.content ? page.data.content : [],
      );
      console.log(
        `[MESSAGES] API 메시지 로드: ${allAPIMessages.length}개, 페이지 수: ${roomMessages.pages.length}`,
      );
      setApiMessages(allAPIMessages);
    }
  }, [roomMessages]);

  // 채팅방 목록 스크롤 핸들러
  const handleChatListScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
      const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;

      console.log("[SCROLL] scrollTop:", scrollTop);

      // 스크롤이 90% 이상일 때 다음 페이지 로드
      if (
        scrollPercentage > 0.9 &&
        hasNextChatRoomPage &&
        !isFetchingNextChatRoomPage
      ) {
        console.log("[CHAT_LIST_SCROLL] 다음 페이지 로드 시작");
        fetchNextChatRoomPage();
      }
    },
    [hasNextChatRoomPage, isFetchingNextChatRoomPage, fetchNextChatRoomPage],
  );

  return (
    <div className={"min-h-screen"}>
      <FunctionLayout
        title="채팅 관리"
        description={`총 ${managerChatRooms?.data?.totalElements || 0}개`}
      >
        <div className="flex items-center gap-2">
          <div
            className={`h-2 w-2 rounded-full ${
              connectionStatus === "connected"
                ? "bg-green-500"
                : connectionStatus === "connecting"
                  ? "bg-yellow-500"
                  : "bg-red-500"
            }`}
          ></div>
          <Text size="sm" className="text-gray-600">
            {connectionStatus === "connected"
              ? "실시간 연결됨"
              : connectionStatus === "connecting"
                ? "연결 중..."
                : "연결 끊김"}
          </Text>
          {!isConnected && (
            <Button
              size="sm"
              variant="outline"
              onClick={reconnect}
              className="text-xs ml-2"
            >
              재연결
            </Button>
          )}
        </div>
      </FunctionLayout>

      <div className="flex h-full gap-6 p-6 text-left">
        {/* 좌측 목록 영역 */}
        <div className={isFormVisible || isChatVisible ? "flex-1" : "w-full"}>
          <Card className="p-6 h-full">
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1 text-left">
                <Text variant="label" size="lg">
                  채팅 목록
                </Text>
              </div>
              <div>
                <Button
                  onClick={handleAddClick}
                  variant="ghost"
                  size="sm"
                  className="text-blue-500"
                >
                  추가
                </Button>
              </div>
            </div>

            {/* 스크롤 가능한 채팅 목록 */}
            <div
              ref={chatListRef}
              className="space-y-4 overflow-auto"
              style={{ maxHeight: "50vh" }}
              onScroll={handleChatListScroll}
            >
              {managerChatRooms?.data &&
              managerChatRooms.data.content.length > 0 ? (
                <>
                  {managerChatRooms.data.content.map((item) => {
                    const isSelected = item.id === selectRoomId;
                    return (
                      <div
                        key={item.id}
                        className={`flex items-center justify-between p-4 rounded-xl transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-blue-50 border-2 border-blue-200"
                            : "hover:bg-gray-50"
                        }`}
                        onClick={() =>
                          handleChatClick(item.id, item.customer.id)
                        }
                      >
                        <div className="flex-1 flex flex-col justify-start items-start gap-2">
                          <div>
                            <Text variant="label">
                              {!!item.customer ? item.customer.name : "미정"}
                            </Text>
                          </div>
                          <div>
                            <Text variant="secondary" className="font-medium">
                              {`담당자 : ${!!item.manager ? item.manager.name : "미정"}`}
                            </Text>
                          </div>
                        </div>

                        <div className="flex-1">
                          <Text variant="secondary" className="truncate">
                            {item.lastMessageContent || "메시지 없음"}
                          </Text>
                        </div>

                        <div className="flex-1">
                          <Text variant="secondary">
                            {convertStringToDate(item.createdAt)}
                          </Text>
                        </div>

                        {!!item.unreadCount && (
                          <div className="flex items-center gap-4">
                            <Button className="bg-danger-500 hover:bg-danger-100 text-white rounded-full h-8 w-8 flex items-center justify-center flex-shrink-0 transition-colors">
                              {item.unreadCount}
                            </Button>
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* 로딩 인디케이터 */}
                  {isFetchingNextChatRoomPage && (
                    <div className="flex justify-center py-4">
                      <Text variant="secondary" size="sm">
                        채팅방 목록을 불러오는 중...
                      </Text>
                    </div>
                  )}
                </>
              ) : isManagerChatLoading ? (
                <div className="flex flex-col justify-center items-center h-full w-full">
                  <Text variant="secondary">채팅방 목록을 불러오는 중...</Text>
                </div>
              ) : (
                <div className="flex flex-col justify-center items-center h-full w-full">
                  <div>
                    <Text variant={"secondary"}>등록된 채팅이 없습니다.</Text>
                  </div>
                  <div>
                    <Text variant={"secondary"} size="sm" className="mt-2">
                      추가 버튼을 눌러 새로운 채팅을 설정해보세요.
                    </Text>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* 채팅 상세 영역 */}
        {!!selectedGroup?.id && selectRoomId && (
          <ManagerChatDetail
            chatRoomName={chatRoomName}
            messages={allMessages}
            onMessageUpdate={(chatData: ChatMessage) =>
              setApiMessages((prev) => {
                return [chatData, ...prev];
              })
            }
            connectionStatus={connectionStatus}
            showConnectionError={showConnectionError}
            onReconnect={() => reconnect()}
            isMessagesLoading={isMessagesLoading || isFetchingNextPage}
            isMoreMessages={hasNextPage || false}
            onFetchMessages={async () => await fetchNextPage()}
            currentRoomId={selectRoomId}
          />
        )}

        {/* 우측 폼 영역 */}
        {isFormVisible && (
          <div className="flex-1">
            <Card className="p-6 h-full">
              <div className="flex justify-between items-center mb-6">
                <Text variant="label" size="lg">
                  채팅 추가
                </Text>
              </div>

              <div className="space-y-4">
                <div>
                  <Text size="sm" className="text-gray-600 mb-2">
                    사용자
                  </Text>
                  <Select
                    options={userSelectOption}
                    value={formData.userId}
                    onValueChange={(value) =>
                      setFormData((prev) => ({
                        ...prev,
                        userId: value,
                      }))
                    }
                    placeholder="사용자를 선택해주세요."
                  />
                </div>

                <div className="flex gap-3 w-1/4">
                  <Button
                    onClick={handleSave}
                    variant={"light"}
                    className="flex-1"
                    disabled={!formData.userId || isCreateChatRoomPending}
                  >
                    {isCreateChatRoomPending ? "생성 중..." : "생성하기"}
                  </Button>
                  <Button
                    onClick={handleCancel}
                    variant="secondary"
                    className="flex-1"
                  >
                    취소하기
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManagerChatManagePage;
