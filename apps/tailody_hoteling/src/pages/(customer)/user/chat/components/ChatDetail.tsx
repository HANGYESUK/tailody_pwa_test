import { AlertCircle, Loader2, Send, Wifi, WifiOff } from "lucide-react";
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Button, Text, TextArea, toastMessage } from "@repo/ui";
import { useLocation, useNavigate } from "react-router";
import useHeader from "@/hook/useHeader.ts";
import {
  useInfiniteQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import {
  CHAT_CONTENT_TYPE,
  CHAT_MESSAGE_TYPE,
  getMessages,
  postCreateCustomerChatRoom,
  postCustomerSendMessage,
  putMarkAsRead,
} from "@repo/api";
import { useAllGroups } from "@/hook/useAllGroups.ts";

import { ChatMessage } from "@/stores/connectionStore.ts";
import { useConnection } from "@/hook/useConnection.ts";

const ChatDetail = () => {
  const navigate = useNavigate();
  const { getGroupById, groups } = useAllGroups();
  const location = useLocation();
  const urlParams = new URLSearchParams(location.search);
  const chatIdFromUrl = urlParams.get("chatRoomId");
  const groupIdFromUrl = urlParams.get("groupId");

  const { setHeader } = useHeader();
  const queryClient = useQueryClient();

  const userId = localStorage.getItem("id");

  // state
  const [inputMessage, setInputMessage] = useState("");
  const [apiMessages, setApiMessages] = useState<ChatMessage[]>([]);
  const [currentRoomId, setCurrentRoomId] = useState<number | null>(
    chatIdFromUrl ? parseInt(chatIdFromUrl) : null,
  );
  const [isUserAtTop, setIsUserAtTop] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  // Ref
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const previousScrollHeightRef = useRef<number>(0);
  const isLoadingMoreRef = useRef(false);

  // 날짜 포맷팅 함수들
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    // 날짜 비교를 위해 시간 정보 제거
    const messageDate = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
    );
    const todayDate = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );
    const yesterdayDate = new Date(
      yesterday.getFullYear(),
      yesterday.getMonth(),
      yesterday.getDate(),
    );

    if (messageDate.getTime() === todayDate.getTime()) {
      return "오늘";
    } else if (messageDate.getTime() === yesterdayDate.getTime()) {
      return "어제";
    } else {
      return date.toLocaleDateString("ko-KR", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }
  };

  const convertToKoreaTime = (utcDateString: string): Date => {
    // UTC 시간으로 Date 객체 생성
    const utcDate = new Date(utcDateString);

    // 한국시간은 UTC+9이므로 9시간(9 * 60 * 60 * 1000ms) 추가
    const koreaTimeOffset = 9 * 60 * 60 * 1000;
    const koreaTime = new Date(utcDate.getTime() + koreaTimeOffset);

    return koreaTime;
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("ko-KR", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  };

  // 날짜가 바뀌었는지 확인하는 함수
  const shouldShowDateDivider = (currentMsg: any, previousMsg: any) => {
    if (!previousMsg) return true;

    const currentDate = new Date(currentMsg.createdAt);
    const previousDate = new Date(previousMsg.createdAt);

    // 날짜 비교 (시간 정보 제거)
    const currentDay = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth(),
      currentDate.getDate(),
    );
    const previousDay = new Date(
      previousDate.getFullYear(),
      previousDate.getMonth(),
      previousDate.getDate(),
    );

    return currentDay.getTime() !== previousDay.getTime();
  };

  // 채팅방 읽기 mutation
  const { mutateAsync: putChatRead, isPending: isPutChatReadPending } =
    useMutation({
      mutationFn: (roomId: number) =>
        putMarkAsRead({
          pathParams: { roomId: roomId },
        }),
    });

  // Chat Connection Hook 사용 (새로운 컨텍스트 포함)
  const { connectionStatus, showConnectionError, messageContext, reconnect } =
    useConnection({
      roomId: currentRoomId,
      onMessageReceived: async (message: ChatMessage) => {
        console.log(`[COMPONENT] 새 메시지 수신:`, message);
        if (currentRoomId) {
          console.log(`[COMPONENT] 새 메시지 추가!!:`, message);
          await putChatRead(currentRoomId);
          setApiMessages((prev) => {
            const newMessage = {
              id: message.id,
              chatRoomId: currentRoomId,
              senderId: message.senderId,
              content: message.content,
              contentType: CHAT_CONTENT_TYPE.TEXT,
              messageType: CHAT_MESSAGE_TYPE.NORMAL,
              createdAt: message.createdAt,
            };

            // 중복 체크
            const isDuplicate = prev.some((msg) => msg.id === newMessage.id);
            if (isDuplicate) {
              console.log(`[COMPONENT] 중복 메시지 무시: ${newMessage.id}`);
              return prev;
            }

            return [...prev, newMessage];
          });
        }
      },
      onConnectionStatusChange: (status) => {
        console.log(`[COMPONENT] 연결 상태 변경: ${status}`);
      },
    });

  // useInfiniteQuery로 메시지 조회 (첫 페이지만 자동 로드)
  const {
    data: roomMessages,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isMessagesLoading,
    refetch: messagesRefetch,
  } = useInfiniteQuery({
    queryKey: ["getChatMessages", currentRoomId],
    queryFn: ({ pageParam = 0 }) => {
      console.log(
        `[API] 메시지 페이지 요청: page=${pageParam}, roomId=${currentRoomId}`,
      );
      return getMessages({
        pathParams: { roomId: currentRoomId },
        queryParams: { page: pageParam, size: 20 },
      });
    },
    enabled: !!currentRoomId,
    retry: 3,
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.success && lastPage.data?.content) {
        const currentPage = allPages.length - 1;
        const hasMore = lastPage.data.content.length === 20;
        return hasMore ? currentPage + 1 : undefined;
      }
      return undefined;
    },
  });

  // 메시지 로드 처리 - 중복 방지와 초기/추가 로드 구분
  useEffect(() => {
    if (roomMessages?.pages) {
      const allAPIMessages = roomMessages.pages.flatMap((page) =>
        page.success && page.data?.content ? page.data.content : [],
      );

      console.log(`[MESSAGES] 전체 로드: ${allAPIMessages.length}개`);

      // 메시지가 추가되었는지 확인
      const wasMessagesAdded = allAPIMessages.length > apiMessages.length;

      setApiMessages(allAPIMessages);

      // 초기 로드 완료 후 최하단으로 스크롤
      if (isInitialLoad && allAPIMessages.length > 0) {
        setTimeout(() => {
          scrollToBottom();
          setIsInitialLoad(false);
        }, 100);
      }

      // 추가 메시지 로드 후 스크롤 위치 조정
      if (
        !isInitialLoad &&
        wasMessagesAdded &&
        previousScrollHeightRef.current > 0
      ) {
        setTimeout(() => {
          const messagesContainer = messagesRef.current;
          if (messagesContainer) {
            const currentScrollHeight = messagesContainer.scrollHeight;
            const addedHeight =
              currentScrollHeight - previousScrollHeightRef.current;

            console.log(
              `[MESSAGES] 메시지 추가 후 스크롤 조정: 이전 높이 ${previousScrollHeightRef.current}px, 현재 높이 ${currentScrollHeight}px, 추가된 높이 ${addedHeight}px`,
            );

            if (addedHeight > 0) {
              messagesContainer.scrollTop = addedHeight;
            }

            previousScrollHeightRef.current = 0;
            isLoadingMoreRef.current = false;
          }
        }, 50);
      }
    }
  }, [roomMessages, isInitialLoad]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;

    // 상단 95%에 도달했는지 확인
    const scrollPercent = (scrollTop / (scrollHeight - clientHeight)) * 100;
    const isNearTop = scrollPercent <= 5; // 상단 5% 이내 (95% 스크롤)

    console.log(`[SCROLL] scrollPercent: ${scrollPercent.toFixed(2)}%`);
    setIsUserAtTop(scrollPercent > 5 && scrollPercent < 99); // 하단 이동 버튼 표시용

    // 추가 로드 조건 체크
    if (
      !isInitialLoad &&
      isNearTop &&
      hasNextPage &&
      !isFetchingNextPage &&
      !isLoadingMoreRef.current
    ) {
      console.log("[SCROLL] 상단 95% 도달, 다음 페이지 로드 시작");
      isLoadingMoreRef.current = true;
      previousScrollHeightRef.current = scrollHeight;
      fetchNextPage();
    }
  };

  // 페이지 로드 후 스크롤 위치 조정
  useLayoutEffect(() => {
    if (isFetchingNextPage === false && previousScrollHeightRef.current > 0) {
      const messagesContainer = messagesRef.current;
      if (messagesContainer) {
        const currentScrollHeight = messagesContainer.scrollHeight;
        const addedHeight =
          currentScrollHeight - previousScrollHeightRef.current;

        console.log(
          `[SCROLL] 페이지 로드 후 스크롤 조정: 이전 높이 ${previousScrollHeightRef.current}px, 현재 높이 ${currentScrollHeight}px, 추가된 높이 ${addedHeight}px`,
        );

        if (addedHeight > 0) {
          // 추가된 높이만큼 스크롤 위치 조정하여 기존 위치 유지
          messagesContainer.scrollTop = addedHeight;
        } else {
          // 높이 변화가 없을 경우, 최소한의 스크롤 조정
          messagesContainer.scrollTop = Math.max(
            50,
            messagesContainer.scrollTop,
          );
        }

        previousScrollHeightRef.current = 0;
        isLoadingMoreRef.current = false;
      }
    }
  }, [isFetchingNextPage, roomMessages]);

  // 채팅방 생성 mutation
  const { mutateAsync: createChatRoomMutate } = useMutation({
    mutationFn: (groupId: number) =>
      postCreateCustomerChatRoom({
        bodyParams: { groupId: groupId },
      }),
    onSuccess: (result) => {
      if (result.success && result?.data?.id) {
        setCurrentRoomId(result.data.id);
        messagesRefetch();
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

  // 메시지를 화면 끝으로 스크롤
  const scrollToBottom = useCallback(() => {
    console.log(`[SCROLL_TO_BOTTOM] 하단으로 스크롤`);
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView();
    }
  }, []);

  // 메시지 전송 mutation
  const sendMessageMutation = useMutation({
    mutationFn: postCustomerSendMessage,
    onSuccess: (data) => {
      if (data.success) {
        setInputMessage("");
        const message = data.data;
        if (message) {
          setApiMessages((prev) => {
            const newMessage = {
              id: message.id,
              chatRoomId: currentRoomId,
              senderId: message.senderId,
              content: message.content,
              contentType: CHAT_CONTENT_TYPE.TEXT,
              messageType: CHAT_MESSAGE_TYPE.NORMAL,
              createdAt: message.createdAt,
            };

            // 중복 체크
            const isDuplicate = prev.some((msg) => msg.id === newMessage.id);
            if (isDuplicate) {
              console.log(`[COMPONENT] 중복 메시지 무시: ${newMessage.id}`);
              return prev;
            }
            console.log(`[COMPONENT] 내가 보낸 메세지 추가: ${newMessage.id}`);
            return [newMessage, ...prev];
          });
          setIsUserAtTop(false);
          setTimeout(() => scrollToBottom(), 100);
        }
      }
    },
    onError: (error) => {
      console.error("메시지 전송 실패:", error);
      toastMessage({
        message: "메시지 전송에 실패했습니다.",
        type: "error",
      });
    },
  });

  // 메시지 전송
  const handleSend = useCallback(async () => {
    if (!inputMessage.trim()) return;

    if (groupIdFromUrl && !currentRoomId) {
      try {
        const createChatResponse = await createChatRoomMutate(
          parseInt(groupIdFromUrl),
        );
        if (createChatResponse.data?.id) {
          sendMessageMutation.mutate({
            bodyParams: {
              chatRoomId: createChatResponse.data.id,
              content: inputMessage.trim(),
              contentType: CHAT_CONTENT_TYPE.TEXT,
              messageType: CHAT_MESSAGE_TYPE.NORMAL,
            },
          });
        }
      } catch (error) {
        console.error("채팅방 생성 및 메시지 전송 실패:", error);
      }
    } else if (currentRoomId) {
      sendMessageMutation.mutate({
        bodyParams: {
          chatRoomId: currentRoomId,
          content: inputMessage.trim(),
          contentType: CHAT_CONTENT_TYPE.TEXT,
          messageType: CHAT_MESSAGE_TYPE.NORMAL,
        },
      });
    }
  }, [
    inputMessage,
    currentRoomId,
    groupIdFromUrl,
    createChatRoomMutate,
    sendMessageMutation,
  ]);

  // Enter 키 처리
  const handleKeyPress = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend],
  );

  // 새로운 메시지 컨텍스트를 사용한 메시지 병합
  const allMessages = useMemo(() => {
    const apiMsgs = apiMessages.map((msg) => ({
      ...msg,
      id: msg.id || `api-${msg.senderId}-${msg.createdAt}`,
    }));

    console.log("apiMessages", apiMessages);

    // 새로운 컨텍스트에서 메시지 가져오기
    const contextMessages = messageContext?.messages || [];
    console.log(`[COMPONENT] 컨텍스트 메시지: ${contextMessages.length}개`);

    // 컨텍스트 메시지를 기존 형식으로 변환
    const hookMsgs = contextMessages.map((msg) => ({
      ...msg,
      senderId: msg.senderId,
      createdAt: msg.createdAt,
    }));

    // API 메시지와 Hook 메시지를 합치고 중복 제거
    const messageMap = new Map();

    // API 메시지 먼저 추가
    apiMsgs.forEach((msg) => {
      messageMap.set(msg.id, msg);
    });

    // Hook 메시지 추가 (중복되지 않는 것만)
    hookMsgs.forEach((msg) => {
      if (!messageMap.has(msg.id)) {
        messageMap.set(msg.id, msg);
      }
    });

    // 시간순 정렬 (오래된 것부터)
    return Array.from(messageMap.values()).sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }, [apiMessages, messageContext]);

  const chatRoomName = useMemo(() => {
    if (groupIdFromUrl) {
      return getGroupById(parseInt(groupIdFromUrl))?.name || "-";
    }
    return "-";
  }, [chatIdFromUrl, groupIdFromUrl, groups]);

  // 헤더 업데이트
  useEffect(() => {
    setHeader({
      showBack: true,
      title: chatRoomName,
      onBack: () => {
        navigate("/customer/chat", { replace: true });
        queryClient.refetchQueries({
          queryKey: ["getCustomerRooms"],
        });
      },
    });
  }, [chatRoomName, queryClient, setHeader]);

  // 로딩 화면
  if (isMessagesLoading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-full bg-white">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500 mb-4" />
        <Text size="lg" className="text-gray-600 mb-2">
          로딩중...
        </Text>
      </div>
    );
  }

  // 연결 오류 화면
  if (showConnectionError) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-full bg-white">
        <AlertCircle className="h-12 w-12 text-red-500 mb-4" />
        <Text size="lg" className="text-gray-800 mb-2">
          연결에 실패했습니다
        </Text>
        <Text size="sm" className="text-gray-500 mb-6 text-center">
          네트워크 상태를 확인하고 다시 시도해 주세요
        </Text>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => navigate("/customer/chat")}
            className="px-6"
          >
            채팅 목록으로
          </Button>
          <Button onClick={reconnect} className="px-6">
            다시 연결
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex-1 flex flex-col h-full bg-white rounded-lg overflow-hidden"
      style={{ height: "90vh" }}
    >
      {/* 연결 상태 표시 */}
      <div className="fixed top-0 right-0 mt-12 w-full bg-white">
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center gap-2">
            {connectionStatus === "connected" ? (
              <Wifi className="h-4 w-4 text-green-500" />
            ) : (
              <WifiOff className="h-4 w-4 text-red-500" />
            )}
            <Text
              size="xs"
              className={
                connectionStatus === "connected"
                  ? "text-green-600"
                  : "text-red-600"
              }
            >
              {connectionStatus === "connected"
                ? "연결됨"
                : connectionStatus === "connecting"
                  ? "연결 중..."
                  : "연결 끊김"}
            </Text>
          </div>
          {connectionStatus !== "connected" && (
            <Button
              size="sm"
              variant="outline"
              onClick={reconnect}
              className="text-xs"
            >
              재연결
            </Button>
          )}
        </div>
      </div>

      {/* Messages Container */}
      <div
        ref={messagesRef}
        className="space-y-4 overflow-y-auto flex-1 pt-8 pb-14 h-full"
        onScroll={handleScroll}
      >
        {allMessages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full">
            <Text size="lg" className="text-gray-500 mb-2">
              아직 메시지가 없습니다
            </Text>
            <Text size="sm" className="text-gray-400">
              첫 번째 메시지를 보내보세요!
            </Text>
          </div>
        ) : (
          allMessages.map((msg, index) => {
            const isUser = msg.senderId === userId;
            const convertToKoDate = convertToKoreaTime(msg.createdAt);
            const time = formatTime(convertToKoDate.toString());

            console.log(`메세지 : ${msg.content} - ${time}`);

            const showDateDivider = shouldShowDateDivider(
              msg,
              allMessages[index - 1],
            );

            return (
              <div key={`${msg.id}-${index}`}>
                {/* 날짜 분기선 */}
                {showDateDivider && (
                  <div className="flex items-center justify-center my-4">
                    <div className="flex-grow border-t border-gray-200"></div>
                    <div className="px-4 py-2 bg-gray-100 rounded-full">
                      <Text size="xs" className="text-gray-500">
                        {formatDate(convertToKoDate.toString())}
                      </Text>
                    </div>
                    <div className="flex-grow border-t border-gray-200"></div>
                  </div>
                )}

                {/* 메시지 */}
                <div
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div className="flex items-end gap-2 max-w-[70%]">
                    {isUser && (
                      <div className="mb-1">
                        <Text size="xs" className="text-gray-500">
                          {time}
                        </Text>
                      </div>
                    )}

                    <div
                      className={`px-3 py-2 rounded-2xl ${
                        isUser
                          ? "bg-blue-500 text-white rounded-t-lg rounded-bl-lg text-left"
                          : "bg-gray-100 text-gray-800 rounded-t-lg rounded-br-lg text-left"
                      }`}
                    >
                      <Text
                        size="sm"
                        className={isUser ? "text-white" : "text-gray-800"}
                      >
                        {msg.content
                          .split("\n")
                          .map((line: string, lineIndex: number) => (
                            <React.Fragment key={lineIndex}>
                              {line}
                              {lineIndex <
                                msg.content.split("\n").length - 1 && <br />}
                            </React.Fragment>
                          ))}
                      </Text>
                    </div>

                    {!isUser && (
                      <div className="mb-1">
                        <Text size="xs" className="text-gray-500">
                          {time}
                        </Text>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 하단 이동 버튼 */}
      {isUserAtTop && (
        <div className="fixed right-4 z-10" style={{ bottom: "6rem" }}>
          <Button
            variant="secondary"
            onClick={() => {
              setIsUserAtTop(false);
              scrollToBottom();
            }}
            className="rounded-full p-4"
          >
            ↓
          </Button>
        </div>
      )}

      {/* Input Area */}
      <div className="p-4 fixed w-full bottom-0 bg-white right-0">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <TextArea
              placeholder="메세지를 입력하세요..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="bg-gray-100 focus:border-blue-500 rounded-xl resize-none"
              rows={3}
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!inputMessage.trim() || sendMessageMutation.isPending}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white rounded-full h-12 w-12 flex items-center justify-center flex-shrink-0 transition-colors"
          >
            {sendMessageMutation.isPending ? (
              <Loader2 size={20} className="animate-spin" />
            ) : (
              <Send size={20} className="text-white" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatDetail;
