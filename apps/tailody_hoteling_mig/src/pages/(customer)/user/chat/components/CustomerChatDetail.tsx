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
  getMessages,
  GetMessagesResponseContent,
  postCreateCustomerChatRoom,
  postCustomerSendMessage,
  putMarkAsRead,
} from "@repo/api";
import { useAllGroups } from "@/hook/useAllGroups.ts";

type ConnectionStatus = "connected" | "connecting" | "disconnected";

const CustomerChatDetail = () => {
  const navigate = useNavigate();
  const { getGroupById } = useAllGroups();
  const location = useLocation();
  const urlParams = new URLSearchParams(location.search);
  const chatIdFromUrl = urlParams.get("chatRoomId");
  const groupIdFromUrl = urlParams.get("groupId");

  const chatRoomName = (() => {
    if (groupIdFromUrl) {
      return getGroupById(parseInt(groupIdFromUrl))?.name;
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
  const [currentRoomId, setCurrentRoomId] = useState<number | null>(
    chatIdFromUrl ? parseInt(chatIdFromUrl) : null,
  );
  const [showConnectionError, setShowConnectionError] = useState(false);
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("disconnected");

  // Refs
  const eventSourceRef = useRef<AbortController | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isManualDisconnectRef = useRef(false);
  const maxReconnectAttempts = 100;
  const isConnectingRef = useRef<boolean>(false);
  const messagesRef = useRef<HTMLDivElement>(null);
  const scrollTopRef = useRef<number>(0);
  const isInitialScrollRef = useRef(true);

  const token = localStorage.getItem("token");
  const API_BASE = "https://api.tailody.com";

  // 헤더 생성
  const getHeaders = useCallback(() => {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
    console.log(`[DEBUG] : 요청 헤더: ${JSON.stringify(headers)}`);
    return headers;
  }, [token]);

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
        const hasMore = lastPage.data.content.length === 20; // size와 동일하면 더 있을 가능성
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

    // 스크롤이 상단에 가까울 때 (10px 이내) 다음 페이지 로드
    if (scrollTop < 10 && hasNextPage && !isFetchingNextPage) {
      console.log("[INFO] : 스크롤 상단 도달, 다음 페이지 로드");
      scrollTopRef.current = scrollHeight; // 현재 스크롤 높이 저장
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // 실제 메시지 처리 함수 - 수정된 버전
  const processRealMessage = useCallback(
    (messageData: any) => {
      console.log(`[INFO] : 실제 메시지 처리 시작`);
      console.log(`[DEBUG] : 메시지 데이터:`, messageData);
      console.log(
        `[DEBUG] : 메시지 Room ID: ${messageData.chatRoomId}, 현재 Room ID: ${currentRoomId}`,
      );

      // 타입 안전한 비교
      const messageRoomId = Number(messageData.chatRoomId);
      const currentRoomIdNum = Number(currentRoomId);

      console.log(
        `[DEBUG] : 방 ID 비교: ${messageRoomId} === ${currentRoomIdNum} = ${messageRoomId === currentRoomIdNum}`,
      );

      if (messageRoomId === currentRoomIdNum && currentRoomId !== null) {
        console.log("[SUCCESS] : 현재 채팅방의 메시지이므로 화면에 추가");

        // 메시지 중복 체크 - ID 기반으로만 체크
        setMessages((prevMessages) => {
          // ID가 있는 경우 ID로만 중복 체크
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
          }
          // ID가 없는 경우 임시 ID 생성하여 중복 체크 (fallback)
          else {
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

  // SSE 메시지 처리 (개선된 버전)
  const handleSSEMessage = useCallback(
    (eventType: string, data: string) => {
      console.log(
        `[DEBUG] : SSE 메시지 처리 - 타입: ${eventType}, 데이터:`,
        data,
      );

      try {
        // JSON 파싱 시도
        const messageData = JSON.parse(data);
        console.log(`[DEBUG] : 파싱된 메시지 데이터:`, messageData);

        // 배열 형태인 경우 각 항목 처리
        if (Array.isArray(messageData)) {
          console.log(
            `[INFO] : 배열 형태 데이터 처리 - 길이: ${messageData.length}`,
          );

          messageData.forEach((item, index) => {
            console.log(`[DEBUG] : 배열 항목 ${index}:`, item);

            if (item && item.data) {
              console.log(`[DEBUG] : 배열 항목 ${index} 데이터:`, item.data);

              // 연결 관련 메시지 처리
              if (
                item.data === "connected" ||
                item.data.includes("event:connection")
              ) {
                console.log(`[SUCCESS] : 연결 확인 메시지: ${item.data}`);
                return;
              }

              // 실제 메시지 데이터인지 확인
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

        // 단일 객체 처리
        switch (eventType) {
          case "connection":
            console.log(`[SUCCESS] : 연결 확인:`, data);
            break;

          case "new_message":
          case "message": // 기본 케이스 추가
            console.log(
              `[INFO] : 새 메시지 도착 - Room: ${messageData.chatRoomId}, 현재 Room: ${currentRoomId}`,
            );
            console.log(`[INFO] : 메시지 내용: ${messageData.content}`);
            console.log(
              `[DEBUG] : 발신자: ${messageData.senderId}, 현재 사용자: ${userId}`,
            );

            // 타입 안전한 비교 (문자열로 변환하여 비교)
            const messageRoomId = String(messageData.chatRoomId);
            const currentRoomIdStr = String(currentRoomId);
            console.log(
              `[DEBUG] : 방 ID 비교: "${messageRoomId}" === "${currentRoomIdStr}" = ${messageRoomId === currentRoomIdStr}`,
            );

            if (messageRoomId === currentRoomIdStr && currentRoomId !== null) {
              console.log("[SUCCESS] : 현재 채팅방의 메시지이므로 화면에 추가");
              processRealMessage(messageData);
            } else {
              console.log(
                `[INFO] : 다른 채팅방의 메시지입니다 (현재방: ${currentRoomIdStr}, 메시지방: ${messageRoomId})`,
              );
            }

            // 항상 방 목록 새로고침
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
            // JSON 구조가 메시지 형태라면 메시지로 처리
            if (
              messageData &&
              messageData.messageId &&
              messageData.chatRoomId
            ) {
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
        // JSON이 아닌 경우 단순 텍스트로 처리
        console.log(`[DEBUG] : JSON 파싱 실패, 텍스트로 처리:`, data);
        console.log(`[DEBUG] : 파싱 에러:`, e);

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

  // SSE 연결 - 개선된 버전
  const connectSSE = async () => {
    if (isConnectingRef.current) {
      console.log("[INFO] : 이미 연결 중입니다.");
      return;
    }

    isConnectingRef.current = true;
    isManualDisconnectRef.current = false;
    setConnectionStatus("connecting");
    setShowConnectionError(false);

    try {
      console.log("[INFO] : SSE 연결 시작...");

      const response = await fetch(`${API_BASE}/api/v1/chat/connect`, {
        method: "GET",
        headers: getHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      // 기존 연결 정리
      if (eventSourceRef.current) {
        eventSourceRef.current.abort();
      }

      eventSourceRef.current = new AbortController();
      const reader = response.body?.getReader();
      if (!reader) throw new Error("스트림 리더를 생성할 수 없습니다.");

      const decoder = new TextDecoder();
      console.log("[SUCCESS] : SSE 연결 성공");
      setConnectionStatus("connected");
      setReconnectAttempts(0);

      let buffer = "";

      // 스트림 읽기 루프
      const processStream = async () => {
        try {
          while (true) {
            const { done, value } = await reader.read();

            if (done) {
              console.log("[INFO] : 스트림 종료");
              break;
            }

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            let currentEvent = "";
            let currentData = "";

            for (const line of lines) {
              const trimmedLine = line.trim();

              if (trimmedLine.startsWith("event:")) {
                currentEvent = trimmedLine.slice(6).trim();
                console.log(`[DEBUG] : 이벤트 타입: ${currentEvent}`);
              } else if (trimmedLine.startsWith("data:")) {
                currentData = trimmedLine.slice(5).trim();
                console.log(`[DEBUG] : 데이터 수신: ${currentData}`);

                if (currentData && currentData !== "[DONE]") {
                  handleSSEMessage(currentEvent || "message", currentData);
                }

                // 이벤트 처리 후 초기화
                currentEvent = "";
                currentData = "";
              } else if (trimmedLine === "") {
                // 빈 라인은 이벤트 구분자
                continue;
              }
            }
          }
        } catch (streamError) {
          console.log("[ERROR] : 스트림 처리 오류:", streamError);
          throw streamError;
        }
      };

      await processStream();

      // 정상적으로 연결이 종료된 경우
      if (!isManualDisconnectRef.current) {
        handleConnectionError();
      }
    } catch (error) {
      console.log(`[ERROR] : SSE 연결 오류:`, error);

      if (!isManualDisconnectRef.current) {
        handleConnectionError();
      }
    } finally {
      isConnectingRef.current = false;
      if (isManualDisconnectRef.current) {
        setConnectionStatus("disconnected");
      }
    }
  };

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
    mutationFn: postCustomerSendMessage,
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
      eventSourceRef.current.abort();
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

    if (groupIdFromUrl && !currentRoomId) {
      try {
        const createChatResponse = await createChatRoomMutate(
          parseInt(groupIdFromUrl),
        );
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

  // 컴포넌트 언마운트 시 정리
  // useEffect(() => {
  //   return () => {
  //     disconnectSSE();
  //   };
  // }, [disconnectSSE]);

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

  // 초기 연결 및 채팅방 ID 변경 시 연결
  useEffect(() => {
    if (
      currentRoomId &&
      !isConnectingRef.current &&
      connectionStatus === "disconnected"
    ) {
      console.log("[INFO] : 채팅방 연결 시작");
      connectSSE();
    }
  }, [currentRoomId, connectionStatus]);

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
        // 새로운 컨텐츠가 로드된 후 스크롤 위치 조정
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
      <div className={"fixed top-0 right-0 mt-12 w-full bg-white"}>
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
        className="overflow-y-auto space-y-4 flex-1 mt-8 mb-14"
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
      <div className="p-4 fixed w-full bottom-0 bg-white right-0">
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

export default CustomerChatDetail;
