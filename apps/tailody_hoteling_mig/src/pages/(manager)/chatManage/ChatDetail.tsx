import { AlertCircle, Loader2, Send, Wifi, WifiOff } from "lucide-react";
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Button, Text, TextArea, toastMessage } from "@repo/ui";
import { useLocation, useNavigate } from "react-router";
import useHeader from "@/hook/useHeader.ts";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  CHAT_CONTENT_TYPE,
  CHAT_MESSAGE_TYPE,
  postManagerSendMessage,
} from "@repo/api";
import { ChatMessage, ConnectionStatus } from "@/stores/connectionStore.ts";

export interface ManagerChatDetailProps {
  chatRoomName?: string;
  messages: ChatMessage[];
  connectionStatus: ConnectionStatus;
  showConnectionError: boolean;
  onMessageUpdate: (chatData: ChatMessage) => void;
  onReconnect: () => void;
  isMessagesLoading: boolean;
  isMoreMessages: boolean;
  onFetchMessages: () => void;
  currentRoomId: number;
}

const ManagerChatDetail = ({
  chatRoomName,
  messages,
  onMessageUpdate,
  connectionStatus,
  showConnectionError,
  onReconnect,
  isMessagesLoading,
  isMoreMessages,
  onFetchMessages,
  currentRoomId,
}: ManagerChatDetailProps) => {
  const navigate = useNavigate();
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
  const [isUserAtTop, setIsUserAtTop] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [previousScrollHeight, setPreviousScrollHeight] = useState(0);

  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);

  // 메시지 스크롤 핸들러
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;

    // 상단 95%에 도달했는지 확인
    const scrollPercent = (scrollTop / (scrollHeight - clientHeight)) * 100;
    const isNearTop = scrollPercent <= 5; // 상단 5% 이내 (95% 스크롤)

    // console.log(`[SCROLL] scrollPercent: ${scrollPercent.toFixed(2)}%`);
    setIsUserAtTop(scrollPercent > 5 && scrollPercent < 99); // 하단 이동 버튼 표시용
    // 추가 로드 조건 체크
    if (!isInitialLoad && isNearTop && isMoreMessages && !isMessagesLoading) {
      console.log("[SCROLL] 상단 95% 도달, 다음 페이지 로드 시작");
      console.log(`[SCROLL] scrollHeight: ${scrollHeight}`);
      setPreviousScrollHeight(scrollHeight);
      onFetchMessages();
    }
  };

  // 메시지 전송 mutation
  const sendMessageMutation = useMutation({
    mutationFn: postManagerSendMessage,
    onSuccess: (data) => {
      if (data.success && data.data) {
        const message = data.data;
        setMessage("");
        onMessageUpdate(message);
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

  const scrollToBottom = useCallback(() => {
    console.log(`[SCROLL_TO_BOTTOM] 하단으로 스크롤`);
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView();
    }
  }, []);

  // 메시지 전송
  const handleSend = useCallback(async () => {
    if (!message.trim()) return;
    sendMessageMutation.mutate({
      bodyParams: {
        chatRoomId: currentRoomId,
        content: message.trim(),
        contentType: CHAT_CONTENT_TYPE.TEXT,
        messageType: CHAT_MESSAGE_TYPE.NORMAL,
      },
    });
  }, [message, sendMessageMutation, currentRoomId]);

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

  // 메시지 로드 처리 - 중복 방지와 초기/추가 로드 구분
  useEffect(() => {
    // 초기 로드 완료 후 최하단으로 스크롤
    if (isInitialLoad) {
      setTimeout(() => {
        scrollToBottom();
        setIsInitialLoad(false);
      }, 100);
    }

    // 추가 메시지 로드 후 스크롤 위치 조정
    if (!isInitialLoad && previousScrollHeight > 0) {
      setTimeout(() => {
        const messagesContainer = messagesRef.current;
        if (messagesContainer) {
          const currentScrollHeight = messagesContainer.scrollHeight;
          const addedHeight = currentScrollHeight - previousScrollHeight;

          console.log(
            `[MESSAGES] 메시지 추가 후 스크롤 조정: 이전 높이 ${previousScrollHeight}px, 현재 높이 ${currentScrollHeight}px, 추가된 높이 ${addedHeight}px`,
          );

          if (addedHeight > 0) {
            messagesContainer.scrollTop = addedHeight;
          }

          setPreviousScrollHeight(0);
        }
      }, 50);
    }
  }, [messages, isInitialLoad, isMessagesLoading]);

  // 페이지 로드 후 스크롤 위치 조정
  useLayoutEffect(() => {
    if (isMessagesLoading === false && previousScrollHeight > 0) {
      const messagesContainer = messagesRef.current;
      if (messagesContainer) {
        const currentScrollHeight = messagesContainer.scrollHeight;
        const addedHeight = currentScrollHeight - previousScrollHeight;

        console.log(
          `[SCROLL] 페이지 로드 후 스크롤 조정: 이전 높이 ${previousScrollHeight}px, 현재 높이 ${currentScrollHeight}px, 추가된 높이 ${addedHeight}px`,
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
        setPreviousScrollHeight(0);
      }
    }
  }, [isMessagesLoading, messages, isMoreMessages]);

  // 로딩 화면
  if (isMessagesLoading && messages.length === 0) {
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
            onClick={() => navigate(-1)}
            className="px-6"
          >
            채팅 목록으로
          </Button>
          <Button onClick={() => onReconnect()} className="px-6">
            다시 연결
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex-1 flex flex-col h-full bg-white rounded-lg overflow-hidden"
      style={{ minHeight: "600px" }}
    >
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
              onClick={() => onReconnect()}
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
        onScroll={handleScroll}
      >
        {/* 로딩 인디케이터 - 상단 */}
        {isMessagesLoading && (
          <div className="flex justify-center py-4">
            <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
          </div>
        )}

        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full">
            <Text size="lg" className="text-gray-500 mb-2">
              아직 메시지가 없습니다
            </Text>
            <Text size="sm" className="text-gray-400">
              첫 번째 메시지를 보내보세요!
            </Text>
          </div>
        ) : (
          messages.map((msg, index) => {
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

      {isUserAtTop && (
        <div className="fixed bottom-20 right-4 z-10">
          <Button
            variant="light"
            onClick={() => {
              setIsUserAtTop(false);
              scrollToBottom();
            }}
            className="rounded-full  p-4"
          >
            ↓
          </Button>
        </div>
      )}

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
