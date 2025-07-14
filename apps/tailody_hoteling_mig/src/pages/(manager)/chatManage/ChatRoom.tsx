import { AlertCircle, Loader2, Send, Wifi, WifiOff } from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Button, Text, TextArea, toastMessage } from "@repo/ui";
import { useLocation, useNavigate } from "react-router";
import useHeader from "@/hook/useHeader.ts";
import {
  useMutation,
  useInfiniteQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  CHAT_CONTENT_TYPE,
  CHAT_MESSAGE_TYPE,
  getConfig,
  getMessages,
  GetMessagesResponseContent,
  postCreateCustomerChatRoom,
  postManagerSendMessage,
  putMarkAsRead,
} from "@repo/api";
import { useGroups } from "@/hook/useGroups.ts";

// 메시지 타입
interface ChatMessage {
  id: number;
  chatRoomId: number;
  senderId: string;
  content: string;
  contentType: string;
  messageType: string;
  createdAt: string;
  senderName?: string;
  senderEmail?: string;
}

type ConnectionStatus = "connected" | "connecting" | "disconnected";

export interface ManagerChatDetailProps {
  groupId: number;
  chatRoomId: number;
}

const ManagerChatDetail = ({ groupId, chatRoomId }: ManagerChatDetailProps) => {
  const navigate = useNavigate();
  const { getGroupById } = useGroups();
  const location = useLocation();

  const chatRoomName = (() => {
    if (groupId) {
      return getGroupById(groupId)?.name;
    }
    return "-";
  })();

  const queryClient = useQueryClient();

  useHeader({
    showBack: true,
    title: chatRoomName,
    onBack: () => {
      navigate(-1);
      queryClient.refetchQueries();
    },
  });

  const userId = localStorage.getItem("id");

  // State 관리
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<GetMessagesResponseContent[]>([]);
  const [reconnectAttempts, setReconnectAttempts] = useState(0);
  const [currentRoomId, setCurrentRoomId] = useState<number>(chatRoomId);
  const [showConnectionError, setShowConnectionError] = useState(false);
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("disconnected");

  // Refs
  const eventSourceRef = useRef<EventSource | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isManualDisconnectRef = useRef(false);
  const maxReconnectAttempts = 100;
  const isConnectingRef = useRef<boolean>(false);
  const messagesRef = useRef<HTMLDivElement>(null);
  const scrollTopRef = useRef<number>(0);
  const isInitialScrollRef = useRef(true);

  const token = localStorage.getItem("token");
  const API_BASE = getConfig().baseUrl;

  // useInfiniteQuery로 메시지 조회 (무한 스크롤)
  const {
    data: roomMessages,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isMessagesLoading,
    refetch: messagesRefetch,
  } = useInfiniteQuery({
    queryKey: ["getChatMessages", currentRoomId],
    queryFn: ({ pageParam = 0 }) =>
      getMessages({
        pathParams: { roomId: currentRoomId },
        queryParams: { page: pageParam, size: 20 },
      }),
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

  // 스크롤 이벤트 처리 (상단 스크롤 시 이전 페이지 로드)
  const handleScroll = useCallback(() => {
    const messagesContainer = messagesRef.current;
    if (!messagesContainer) return;

    const { scrollTop, scrollHeight, clientHeight } = messagesContainer;

    if (scrollTop < 10 && hasNextPage && !isFetchingNextPage) {
      console.log("[INFO] : 스크롤 상단 도달, 다음 페이지 로드");
      scrollTopRef.current = scrollHeight;
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // 실제 메시지 처리 함수
  const processRealMessage = useCallback(
    (messageData: any) => {
      console.log(`[INFO] : 실제 메시지 처리 시작`);
      console.log(`[DEBUG] : 메시지 데이터:`, messageData);
      console.log(
        `[DEBUG] : 메시지 Room ID: ${messageData.chatRoomId}, 현재 Room ID: ${currentRoomId}`,
      );

      const messageRoomId = Number(messageData.chatRoomId);
      const currentRoomIdNum = Number(currentRoomId);

      console.log(
        `[DEBUG] : 방 ID 비교: ${messageRoomId} === ${currentRoomIdNum} = ${messageRoomId === currentRoomIdNum}`,
      );

      if (messageRoomId === currentRoomIdNum && currentRoomId !== null) {
        console.log("[SUCCESS] : 현재 채팅방의 메시지이므로 화면에 추가");

        setMessages((prevMessages) => {
          if (messageData.messageId) {
            const isDuplicate = prevMessages.some(
              (msg) => msg.id === messageData.messageId,
            );

            if (isDuplicate) {
              console.log(
                `[INFO] : 중복 메시지 발견 (ID: ${messageData.messageId}), 추가하지 않음`,
              );
              return prevMessages;
            }
          } else {
            const tempId = `${messageData.senderId}-${messageData.content}-${messageData.createdAt}`;
            const isDuplicate = prevMessages.some(
              (msg) =>
                `${msg.senderId}-${msg.content}-${msg.createdAt}` === tempId,
            );

            if (isDuplicate) {
              console.log(
                `[INFO] : 중복 메시지 발견 (임시 ID: ${tempId}), 추가하지 않음`,
              );
              return prevMessages;
            }
          }

          console.log(
            `[SUCCESS] : 새 메시지 추가 (ID: ${messageData.messageId})`,
          );
          return [
            { ...messageData, createdAt: messageData.sentAt },
            ...prevMessages,
          ];
        });
      } else {
        console.log(
          `[INFO] : 다른 채팅방의 메시지입니다 (현재방: ${currentRoomIdNum}, 메시지방: ${messageRoomId})`,
        );
      }
    },
    [currentRoomId],
  );

  // SSE 메시지 처리
  const handleSSEMessage = useCallback(
    (event: MessageEvent) => {
      const eventType = event.type || 'message';
      const data = event.data;

      console.log(
        `[DEBUG] : SSE 메시지 처리 - 타입: ${eventType}, 데이터:`,
        data,
      );

      try {
        const messageData = JSON.parse(data);
        console.log(`[DEBUG] : 파싱된 메시지 데이터:`, messageData);

        if (Array.isArray(messageData)) {
          console.log(
            `[INFO] : 배열 형태 데이터 처리 - 길이: ${messageData.length}`,
          );

          messageData.forEach((item, index) => {
            console.log(`[DEBUG] : 배열 항목 ${index}:`, item);

            if (item && item.data) {
              console.log(`[DEBUG] : 배열 항목 ${index} 데이터:`, item.data);

              if (
                item.data === "connected" ||
                item.data.includes("event:connection")
              ) {
                console.log(`[SUCCESS] : 연결 확인 메시지: ${item.data}`);
                return;
              }

              try {
                const nestedData = JSON.parse(item.data);
                console.log(`[DEBUG] : 중첩 파싱 데이터:`, nestedData);

                if (nestedData && nestedData.chatRoomId && nestedData.content) {
                  console.log(`[SUCCESS] : 배열 내 메시지 발견`);
                  processRealMessage(nestedData);
                  messagesRefetch();
                }
              } catch (nestedError) {
                console.log(`[DEBUG] : 중첩 데이터 파싱 실패: ${item.data}`);
              }
            }
          });
          return;
        }

        switch (eventType) {
          case "connection":
            console.log(`[SUCCESS] : 연결 확인:`, data);
            break;

          case "new_message":
          case "message":
            console.log(
              `[INFO] : 새 메시지 도착 - Room: ${messageData.chatRoomId}, 현재 Room: ${currentRoomId}`,
            );

            const messageRoomId = String(messageData.chatRoomId);
            const currentRoomIdStr = String(currentRoomId);
            
            if (messageRoomId === currentRoomIdStr && currentRoomId !== null) {
              console.log("[SUCCESS] : 현재 채팅방의 메시지이므로 화면에 추가");
              processRealMessage(messageData);
            } else {
              console.log(
                `[INFO] : 다른 채팅방의 메시지입니다 (현재방: ${currentRoomIdStr}, 메시지방: ${messageRoomId})`,
              );
            }

            messagesRefetch();
            break;

          case "notification":
            console.log(`[SUCCESS] : 알림 수신:`, messageData);
            if (messageData.type === "NEW_CHAT_REQUEST") {
              console.log("[INFO] : 새 채팅 요청 알림 - 방 목록 새로고침");
              messagesRefetch();
            }
            break;

          default:
            if (messageData && messageData.messageId && messageData.chatRoomId) {
              console.log(
                `[INFO] : 이벤트 타입 불명이지만 메시지 구조 감지 - 메시지로 처리`,
              );

              if (String(messageData.chatRoomId) === String(currentRoomId)) {
                console.log(
                  "[SUCCESS] : 현재 채팅방의 메시지이므로 화면에 추가",
                );
                processRealMessage(messageData);
              }
              messagesRefetch();
            } else {
              console.log(
                `[INFO] : 알 수 없는 이벤트 타입: ${eventType}, 데이터:`,
                data,
              );
            }
        }
      } catch (e) {
        console.log(`[DEBUG] : JSON 파싱 실패, 텍스트로 처리:`, data);

        if (data === "connected") {
          console.log(`[SUCCESS] : 연결 확인:`, data);
        } else {
          console.log(`[INFO] : SSE 데이터:`, data);
        }
      }
    },
    [processRealMessage, currentRoomId, userId, messagesRefetch],
  );

  // 연결 오류 처리
  const handleConnectionError = useCallback(() => {
    console.log("[ERROR] : 연결 오류 발생");
    setConnectionStatus("disconnected");

    if (
      reconnectAttempts < maxReconnectAttempts &&
      !isManualDisconnectRef.current
    ) {
      const delay = Math.min(1000 * Math.pow(2, reconnectAttempts), 30000);
      console.log(`[INFO] : ${delay / 1000}초 후 자동 재연결 시도...`);

      reconnectTimeoutRef.current = setTimeout(() => {
        setReconnectAttempts((prev) => prev + 1);
        connectSSE();
      }, delay);
    } else {
      console.log("[ERROR] : 자동 재연결 포기");
      setShowConnectionError(true);
    }
  }, [reconnectAttempts]);

  // ✅ Native EventSource를 사용한 SSE 연결
  const connectSSE = useCallback(() => {
    // 중복 연결 방지
    if (isConnectingRef.current || connectionStatus === "connected") {
      console.log(`[INFO] : 연결 중복 방지 - isConnecting: ${isConnectingRef.current}, status: ${connectionStatus}`);
      return;
    }

    console.log("[INFO] : SSE 연결 시작 - 상태 잠금");
    isConnectingRef.current = true;
    isManualDisconnectRef.current = false;
    setConnectionStatus("connecting");
    setShowConnectionError(false);

    // 기존 연결 정리
    if (eventSourceRef.current) {
      console.log("[DEBUG] : 기존 EventSource 정리");
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }

    if (!token) {
      console.log("[ERROR] : 토큰이 없습니다");
      isConnectingRef.current = false;
      setConnectionStatus("disconnected");
      setShowConnectionError(true);
      return;
    }

    try {
      console.log("[INFO] : EventSource 생성 시작");
      const url = `${API_BASE}/api/v1/chat/connect?token=${encodeURIComponent(token)}`;
      console.log("[DEBUG] : 연결 URL:", url);

      const eventSource = new EventSource(url);
      eventSourceRef.current = eventSource;

      // ✅ 연결 성공
      eventSource.onopen = (event) => {
        console.log('[SUCCESS] : SSE 연결 성공', event);
        setConnectionStatus('connected');
        setReconnectAttempts(0);
        isConnectingRef.current = false;
      };

      // ✅ 메시지 수신
      eventSource.onmessage = (event) => {
        console.log(`[DEBUG] : 메시지 수신:`, event);
        handleSSEMessage(event);
      };

      // ✅ 에러 발생
      eventSource.onerror = (event) => {
        console.log('[ERROR] : SSE 연결 오류:', event);
        setConnectionStatus('disconnected');
        isConnectingRef.current = false;
        
        // 연결이 닫힌 상태가 아니면 수동으로 닫기
        if (eventSource.readyState !== EventSource.CLOSED) {
          eventSource.close();
        }

        if (!isManualDisconnectRef.current) {
          console.log('[INFO] : 자동 재연결 시도');
          handleConnectionError();
        }
      };

      // ✅ 연결별 이벤트 핸들러 등록
      eventSource.addEventListener('connection', (event) => {
        console.log('[INFO] : 연결 이벤트 수신:', event.data);
      });

      eventSource.addEventListener('new_message', (event) => {
        console.log('[INFO] : 새 메시지 이벤트 수신:', event.data);
        handleSSEMessage(event);
      });

      eventSource.addEventListener('notification', (event) => {
        console.log('[INFO] : 알림 이벤트 수신:', event.data);
        handleSSEMessage(event);
      });

    } catch (error) {
      console.log(`[ERROR] : EventSource 생성 실패:`, error);
      isConnectingRef.current = false;
      setConnectionStatus('disconnected');
      
      if (!isManualDisconnectRef.current) {
        handleConnectionError();
      }
    }
  }, [token, API_BASE, handleSSEMessage, handleConnectionError, connectionStatus]);

  // 채팅방 생성 mutation
  const {
    mutateAsync: createChatRoomMutate,
    isPending: isCreateChatRoomPending,
  } = useMutation({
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

  // 메시지 전송 mutation
  const sendMessageMutation = useMutation({
    mutationFn: postManagerSendMessage,
    onSuccess: (data) => {
      if (data.success) {
        setMessage("");
        messagesRefetch();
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

  // 읽음 처리 mutation
  const markAsReadMutation = useMutation({
    mutationFn: putMarkAsRead,
  });

  // 메시지를 화면 끝으로 스크롤
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // 연결 종료
  const disconnectSSE = useCallback(() => {
    console.log("[INFO] : 연결 수동 종료");
    isManualDisconnectRef.current = true;
    isConnectingRef.current = false;

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }

    setReconnectAttempts(0);
    setConnectionStatus("disconnected");
  }, []);

  // 재연결
  const reconnectSSE = useCallback(() => {
    console.log("[INFO] : 수동 재연결 시도");
    setReconnectAttempts(0);
    setShowConnectionError(false);
    connectSSE();
  }, [connectSSE]);

  // 메시지 전송
  const handleSend = useCallback(async () => {
    if (!message.trim()) return;

    if (groupId && !currentRoomId) {
      try {
        const createChatResponse = await createChatRoomMutate(groupId);
        if (createChatResponse.data?.id) {
          sendMessageMutation.mutate({
            bodyParams: {
              chatRoomId: createChatResponse.data.id,
              content: message.trim(),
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
          content: message.trim(),
          contentType: CHAT_CONTENT_TYPE.TEXT,
          messageType: CHAT_MESSAGE_TYPE.NORMAL,
        },
      });
    }
  }, [
    message,
    currentRoomId,
    groupId,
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

  // 컴포넌트 언마운트 시 정리
  useEffect(() => {
    return () => {
      disconnectSSE();
    };
  }, [disconnectSSE]);

  // 메시지 변경 시 스크롤 (새 메시지에 대해서만)
  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages, scrollToBottom]);

  // 스크롤 이벤트 리스너 추가
  useEffect(() => {
    const messagesContainer = messagesRef.current;
    if (messagesContainer) {
      messagesContainer.addEventListener("scroll", handleScroll);
      return () =>
        messagesContainer.removeEventListener("scroll", handleScroll);
    }
  }, [handleScroll]);

  // 초기 연결 및 채팅방 ID 변경 시 연결 (중복 방지 강화)
  useEffect(() => {
    if (
      currentRoomId &&
      !isConnectingRef.current &&
      connectionStatus === "disconnected"
    ) {
      console.log(`[INFO] : 채팅방 연결 조건 충족 - roomId: ${currentRoomId}, status: ${connectionStatus}`);
      
      // 100ms 지연으로 중복 요청 방지
      const timeoutId = setTimeout(() => {
        if (
          currentRoomId &&
          !isConnectingRef.current &&
          connectionStatus === "disconnected"
        ) {
          console.log("[INFO] : 채팅방 연결 시작");
          connectSSE();
        } else {
          console.log("[INFO] : 연결 조건 변경으로 취소");
        }
      }, 100);

      return () => clearTimeout(timeoutId);
    }
  }, [currentRoomId, connectionStatus, connectSSE]);

  // 메시지 로드 결과 처리 (useInfiniteQuery 데이터 합치기)
  useEffect(() => {
    if (roomMessages?.pages) {
      const allMessages = roomMessages.pages.flatMap((page) =>
        page.success && page.data?.content ? page.data.content : [],
      );
      console.log(`[SUCCESS] : 메시지 로드 성공: ${allMessages.length}개`);
      setMessages(allMessages);
    }
  }, [roomMessages]);

  // 페이지 로드 후 스크롤 위치 조정
  useEffect(() => {
    if (isFetchingNextPage === false && scrollTopRef.current > 0) {
      const messagesContainer = messagesRef.current;
      if (messagesContainer) {
        const newScrollTop =
          messagesContainer.scrollHeight - scrollTopRef.current;
        messagesContainer.scrollTop = newScrollTop;
        scrollTopRef.current = 0;
      }
    }
  }, [isFetchingNextPage]);

  // 초기 로드 시 최하단으로 스크롤
  useEffect(() => {
    if (
      isInitialScrollRef.current &&
      messages.length > 0 &&
      !isMessagesLoading
    ) {
      const messagesContainer = messagesRef.current;
      if (messagesContainer) {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        isInitialScrollRef.current = false;
      }
    }
  }, [messages, isMessagesLoading]);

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
          <Button onClick={reconnectSSE} className="px-6">
            다시 연결
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-white rounded-lg overflow-hidden">
      {/* 연결 상태 표시 */}
      <div className="w-full bg-white">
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
              onClick={reconnectSSE}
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
        className="overflow-y-auto space-y-4 flex-1 px-4"
        style={{
          maxHeight: "500px",
        }}
      >
        {/* 로딩 인디케이터 - 상단 */}
        {isFetchingNextPage && (
          <div className="flex justify-center py-4">
            <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
          </div>
        )}

        {[...messages].reverse().map((msg, index) => {
          const isUser = msg.senderId === userId;
          const time = new Date(msg.createdAt).toLocaleTimeString("ko-KR", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          });

          return (
            <div key={`${msg.id}-${index}`}>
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
                      {msg.content.split("\n").map((line, lineIndex) => (
                        <React.Fragment key={lineIndex}>
          

                {line}
                          {lineIndex < msg.content.split("\n").length - 1 && (
                            <br />
                          )}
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
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 w-full bg-white">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <TextArea
              placeholder="메세지를 입력하세요..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="bg-gray-100 focus:border-blue-500 rounded-xl resize-none"
              rows={3}
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!message.trim() || sendMessageMutation.isPending}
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

export default ManagerChatDetail;