// hooks/useChatConnection.ts
import { useCallback, useEffect, useRef } from "react";
import axios from "axios";
import { getConfig } from "@repo/api";
import { toastMessage } from "@repo/ui";
import {
  useConnectionStore,
  useRoomMessages,
  useConnectionStatus,
  useConnectionError,
  useReconnectAttempts,
  useEventSource,
  useMessageContext,
  useAllMessageContexts,
  type ChatMessage,
  type ConnectionStatus,
} from "@/stores/connectionStore.ts";

interface UseChatConnectionOptions {
  roomId?: number | null;
  onMessageReceived?: (message: ChatMessage) => void;
  onConnectionStatusChange?: (status: ConnectionStatus) => void;
}

export const useConnection = ({
  roomId,
  onMessageReceived,
  onConnectionStatusChange,
}: UseChatConnectionOptions) => {
  // Store actions와 selectors
  const actions = useConnectionStore();
  const connectionStatus = useConnectionStatus();
  const showConnectionError = useConnectionError();
  const reconnectAttempts = useReconnectAttempts();
  const eventSource = useEventSource();
  const messages = useRoomMessages(roomId || null);

  // 새로운 컨텍스트 관련 hooks
  const messageContext = useMessageContext(roomId || null);
  const allMessageContexts = useAllMessageContexts();

  // Refs
  const isManualDisconnectRef = useRef(false);
  const isConnectingRef = useRef(false);
  const isRefreshingTokenRef = useRef(false);
  const isServerErrorStoppedRef = useRef(false); // 500 에러로 인한 중단 상태
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const maxReconnectAttempts = 10;

  // 콜백 refs 추가 (안정적인 참조 유지)
  const onMessageReceivedRef = useRef(onMessageReceived);
  const onConnectionStatusChangeRef = useRef(onConnectionStatusChange);

  // 콜백 refs 업데이트
  useEffect(() => {
    onMessageReceivedRef.current = onMessageReceived;
  }, [onMessageReceived]);

  useEffect(() => {
    onConnectionStatusChangeRef.current = onConnectionStatusChange;
  }, [onConnectionStatusChange]);

  const API_BASE = getConfig().baseUrl;

  // 토큰 갱신 함수
  const refreshTokenAsync = useCallback(async (): Promise<string | null> => {
    if (isRefreshingTokenRef.current) {
      console.log("[HOOK] : 이미 토큰 갱신 중");
      return null;
    }

    const previousRefreshToken = localStorage.getItem("refreshToken");
    if (!previousRefreshToken) {
      console.log("[HOOK] : 리프레시 토큰이 없습니다");
      return null;
    }

    isRefreshingTokenRef.current = true;

    try {
      console.log("[HOOK] : 토큰 갱신 시도");
      const response = await axios.post(
        `${API_BASE}/api/v1/auth/refresh`,
        {},
        {
          headers: {
            "Refresh-Token": `Bearer ${previousRefreshToken}`,
          },
        },
      );

      const token = response?.data?.data?.accessToken;
      const refreshToken = response?.data?.data?.refreshToken;

      if (token) {
        localStorage.setItem("token", token);
        if (refreshToken) {
          localStorage.setItem("refreshToken", refreshToken);
        }
        console.log("[HOOK] : 토큰 갱신 성공");
        return token;
      }
      return null;
    } catch (error) {
      console.error("[HOOK] : 토큰 갱신 실패", error);
      return null;
    } finally {
      isRefreshingTokenRef.current = false;
    }
  }, [API_BASE]);

  // 로그아웃 처리
  const handleLogout = useCallback((): void => {
    console.log("[HOOK] : 로그아웃 처리");
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    isManualDisconnectRef.current = true;
    isConnectingRef.current = false;
    isServerErrorStoppedRef.current = false; // 로그아웃 시 서버 에러 상태 초기화

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    if (eventSource) {
      eventSource.close();
      actions.setEventSource(null);
    }

    actions.setConnectionStatus("disconnected");
    window.location.href = "/";
  }, [eventSource, actions]);

  // EventSource 상태 코드 확인
  const checkEventSourceStatus = useCallback(
    async (url: string, token: string): Promise<number> => {
      try {
        const response = await fetch(url, {
          method: "GET",
          headers: {
            accept: "text/event-stream",
            "accept-language": "en-US,en;q=0.9,ko;q=0.8",
            "cache-control": "no-cache",
            Authorization: `Bearer ${token}`,
          },
          mode: "cors",
          credentials: "omit",
        });

        console.log(`[HOOK] EventSource 상태 확인 결과: ${response.status}`);

        if (response.body) {
          const reader = response.body.getReader();
          reader.cancel();
        }

        return response.status;
      } catch (error) {
        console.error("[HOOK] EventSource 상태 확인 실패", error);

        if (error instanceof TypeError && error.message.includes("fetch")) {
          console.log("[HOOK] 네트워크 에러 또는 CORS 에러 감지");
          return 401;
        }

        return 0;
      }
    },
    [],
  );

  // 메시지 처리 함수 (useCallback으로 메모이제이션)
  const processMessage = useCallback(
    (messageData: any) => {
      const messageRoomId = Number(messageData.chatRoomId);

      console.log("[HOOK] 메시지 처리 시작 - messageData:", messageData);
      console.log("[HOOK] 현재 roomId:", roomId);
      console.log("[HOOK] 메시지 roomId:", messageRoomId);

      if (messageData && messageData.chatRoomId) {
        const processedMessage: ChatMessage = {
          id: messageData.messageId,
          senderId: messageData.senderId,
          content: messageData.content,
          messageId: messageData.messageId,
          sentAt: messageData.sentAt,
          createdAt:
            messageData.sentAt ||
            messageData.createdAt ||
            new Date().toISOString(),
        };

        console.log(
          `[HOOK] 메시지 처리 - Room: ${messageRoomId}, Content: ${processedMessage.content}`,
        );

        // 콜백 실행 (ref 사용)
        if (onMessageReceivedRef.current) {
          console.log("[HOOK] onMessageReceived 콜백 실행");
          const callbackMessage = {
            ...processedMessage,
            chatRoomId: messageRoomId,
          };
          onMessageReceivedRef.current(callbackMessage as any);
        } else {
          console.log("[HOOK] onMessageReceived 콜백이 없음");
        }

        // 토스트 메시지 표시
        toastMessage({
          type: "success",
          message: `새로운 메세지가 도착했습니다. \n[채팅방] : ${messageRoomId} \n\n${processedMessage.content}`,
        });

        // Store에 메시지 추가
        actions.addMessage(messageRoomId, processedMessage);
      }
    },
    [roomId, actions],
  );

  // SSE 메시지 처리 (의존성 배열에서 processMessage 제거)
  const handleSSEMessage = useCallback(
    (event: MessageEvent) => {
      const eventType = event.type || "message";
      const data = event.data;

      console.log(
        `[HOOK] SSE 메시지 처리 - 타입: ${eventType}, 데이터: ${data}`,
      );

      try {
        const messageData = JSON.parse(data);

        if (Array.isArray(messageData)) {
          messageData.forEach((item) => {
            if (item && item.data) {
              if (
                item.data === "connected" ||
                item.data.includes("event:connection")
              ) {
                console.log(`[HOOK] 연결 확인 메시지: ${item.data}`);
                return;
              }

              try {
                const nestedData = JSON.parse(item.data);
                if (nestedData && nestedData.chatRoomId && nestedData.content) {
                  processMessage(nestedData);
                }
              } catch (nestedError) {
                console.log("[HOOK] 중첩 파싱 실패:", nestedError);
              }
            }
          });
          return;
        }

        switch (eventType) {
          case "connection":
            console.log(`[HOOK] 연결 확인:`, data);
            break;

          case "new_message":
          case "message":
            console.log(`[HOOK] 새 메시지 도착`);
            if (messageData && messageData.chatRoomId && messageData.content) {
              processMessage(messageData);
            } else {
              console.log("[HOOK] 메시지 데이터가 불완전함:", messageData);
            }
            break;

          case "notification":
            console.log(`[HOOK] 알림 수신:`, messageData);
            break;

          default:
            if (
              messageData &&
              messageData.messageId &&
              messageData.chatRoomId
            ) {
              processMessage(messageData);
            } else {
              console.log(
                "[HOOK] 기본 케이스 - 메시지 처리 조건 불충족:",
                messageData,
              );
            }
        }
      } catch (e) {
        if (data === "connected") {
          console.log(`[HOOK] 연결 확인:`, data);
        } else {
          console.log("[HOOK] JSON 파싱 실패:", e, "원본 데이터:", data);
        }
      }
    },
    [processMessage],
  );

  // 토큰 갱신 후 재연결
  const handleTokenRefreshAndReconnect =
    useCallback(async (): Promise<boolean> => {
      console.log("[HOOK] : 토큰 갱신 후 재연결 시도");

      try {
        const newToken = await refreshTokenAsync();

        if (newToken) {
          console.log("[HOOK] : 토큰 갱신 성공, 재연결 시도");
          actions.setReconnectAttempts(0);
          return true;
        } else {
          console.log("[HOOK] : 토큰 갱신 실패");
          handleLogout();
          return false;
        }
      } catch (error) {
        console.error("[HOOK] : 토큰 갱신 중 오류 발생", error);
        handleLogout();
        return false;
      }
    }, [refreshTokenAsync, handleLogout, actions]);

  // 서버 에러 처리 함수
  const handleServerError = useCallback(
    (status: number) => {
      console.log(`[HOOK] : 서버 에러 처리 - 상태 코드: ${status}`);

      // 서버 에러 상태로 설정
      isServerErrorStoppedRef.current = true;
      isConnectingRef.current = false;
      isManualDisconnectRef.current = true; // 재연결 시도 방지

      // 진행 중인 재연결 타이머 정리
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = null;
      }

      // EventSource 정리
      if (eventSource) {
        eventSource.close();
        actions.setEventSource(null);
      }

      actions.setConnectionStatus("disconnected");
      actions.setShowConnectionError(true);

      // 서버 에러 토스트 메시지
      toastMessage({
        type: "error",
        message:
          "서버에 일시적인 문제가 발생했습니다. 새로고침을 시도해주세요.",
      });

      console.log("[HOOK] : 서버 에러로 인해 모든 연결 시도가 중단되었습니다");
    },
    [eventSource, actions],
  );

  // 연결 오류 처리
  const handleConnectionError = useCallback(async () => {
    // 이미 서버 에러로 중단된 상태라면 더 이상 처리하지 않음
    if (isServerErrorStoppedRef.current) {
      console.log("[HOOK] : 서버 에러로 중단된 상태, 연결 오류 처리 건너뜀");
      return;
    }

    console.log("[HOOK] : 연결 오류 발생");
    actions.setConnectionStatus("disconnected");

    const token = localStorage.getItem("token");
    if (token) {
      const url = `${API_BASE}/api/v1/chat/connect`;
      const status = await checkEventSourceStatus(url, token);

      if (status === 0) {
        handleLogout();
        return;
      } else if (status === 401 || status === 403) {
        console.log("[HOOK] : 인증 오류 감지, 토큰 갱신 시도");

        const tokenRefreshSuccess = await handleTokenRefreshAndReconnect();

        if (tokenRefreshSuccess) {
          console.log("[HOOK] : 토큰 갱신 성공, 즉시 재연결");
          setTimeout(() => {
            if (
              !isManualDisconnectRef.current &&
              !isServerErrorStoppedRef.current
            ) {
              connectInternal();
            }
          }, 500);
          return;
        } else {
          console.log("[HOOK] : 토큰 갱신 실패, 로그아웃 처리");
          return;
        }
      } else if (status === 500 || status >= 500) {
        // 500번대 서버 에러 처리 - 완전히 중단
        console.log("[HOOK] : 서버 에러 감지, 모든 연결 시도 중단");
        handleServerError(status);
        return;
      }
      // 재연결 시도
      else if (
        reconnectAttempts < maxReconnectAttempts &&
        !isManualDisconnectRef.current &&
        !isServerErrorStoppedRef.current
      ) {
        const delay = Math.min(1000 * Math.pow(2, reconnectAttempts), 30000);
        console.log(
          `[HOOK] : ${delay / 1000}초 후 자동 재연결 시도... (시도 횟수: ${reconnectAttempts})`,
        );

        reconnectTimeoutRef.current = setTimeout(() => {
          actions.setReconnectAttempts(reconnectAttempts + 1);
          if (
            !isManualDisconnectRef.current &&
            !isServerErrorStoppedRef.current
          ) {
            connectInternal();
          }
        }, delay);
      } else if (reconnectAttempts >= maxReconnectAttempts) {
        console.log("[HOOK] : 최대 재연결 시도 횟수 초과");
        actions.setShowConnectionError(true);
      }
    } else {
      console.log("[HOOK] : 자동 재연결 포기");
      actions.setShowConnectionError(true);
    }
  }, [
    API_BASE,
    checkEventSourceStatus,
    handleTokenRefreshAndReconnect,
    handleServerError,
    actions,
    reconnectAttempts,
  ]);

  // 내부 연결 함수
  const connectInternal = useCallback(() => {
    // 서버 에러로 중단된 상태라면 연결 시도하지 않음
    if (isServerErrorStoppedRef.current) {
      console.log("[HOOK] : 서버 에러로 중단된 상태, 연결 시도 건너뜀");
      return;
    }

    if (isConnectingRef.current || connectionStatus === "connected") {
      console.log(
        `[HOOK] : 연결 중복 방지 - isConnecting: ${isConnectingRef.current}, status: ${connectionStatus}`,
      );
      return;
    }

    console.log("[HOOK] : SSE 연결 시작");
    isConnectingRef.current = true;
    isManualDisconnectRef.current = false;
    actions.setConnectionStatus("connecting");
    actions.setShowConnectionError(false);

    if (eventSource) {
      console.log("[HOOK] : 기존 EventSource 정리");
      eventSource.close();
    }

    const token = localStorage.getItem("token");
    if (!token) {
      console.log("[HOOK] : 토큰이 없습니다");
      isConnectingRef.current = false;
      actions.setConnectionStatus("disconnected");
      actions.setShowConnectionError(true);
      handleLogout();
      return;
    }

    try {
      const url = `${API_BASE}/api/v1/chat/connect`;
      console.log("[HOOK] : EventSource 생성 - URL:", url);

      const urlWithToken = `${url}?token=${encodeURIComponent(token)}`;
      const newEventSource = new EventSource(urlWithToken);
      actions.setEventSource(newEventSource);

      newEventSource.onopen = (event) => {
        console.log("[HOOK] : SSE 연결 성공");
        actions.setConnectionStatus("connected");
        actions.setReconnectAttempts(0);
        isConnectingRef.current = false;
        // 연결 성공 시 서버 에러 상태 해제
        isServerErrorStoppedRef.current = false;

        if (onConnectionStatusChangeRef.current) {
          onConnectionStatusChangeRef.current("connected");
        }
      };

      newEventSource.onmessage = (event) => {
        console.log("[HOOK] : SSE onmessage 이벤트 수신");
        handleSSEMessage(event);
      };

      newEventSource.onerror = (event) => {
        console.log("[HOOK] : SSE 연결 오류", event);
        actions.setConnectionStatus("disconnected");
        isConnectingRef.current = false;

        if (newEventSource.readyState !== EventSource.CLOSED) {
          newEventSource.close();
        }

        if (onConnectionStatusChangeRef.current) {
          onConnectionStatusChangeRef.current("disconnected");
        }

        if (
          !isManualDisconnectRef.current &&
          !isServerErrorStoppedRef.current
        ) {
          handleConnectionError();
        }
      };

      // 이벤트 리스너 등록
      newEventSource.addEventListener("connection", (event) => {
        console.log("[HOOK] : 연결 이벤트 수신:", event.data);
      });

      newEventSource.addEventListener("new_message", (event) => {
        console.log("[HOOK] : new_message 이벤트 수신");
        handleSSEMessage(event);
      });

      newEventSource.addEventListener("notification", (event) => {
        console.log("[HOOK] : notification 이벤트 수신");
        handleSSEMessage(event);
      });
    } catch (error) {
      console.log(`[HOOK] : EventSource 생성 실패:`, error);
      isConnectingRef.current = false;
      actions.setConnectionStatus("disconnected");

      if (!isManualDisconnectRef.current && !isServerErrorStoppedRef.current) {
        handleConnectionError();
      }
    }
  }, [
    API_BASE,
    handleSSEMessage,
    connectionStatus,
    eventSource,
    actions,
    handleConnectionError,
  ]);

  // 외부 연결 함수
  const connect = useCallback(() => {
    // 서버 에러 상태 초기화 후 연결 시도
    isServerErrorStoppedRef.current = false;
    connectInternal();
  }, [connectInternal]);

  // 연결 종료
  const disconnect = useCallback(() => {
    console.log("[HOOK] : 연결 수동 종료");
    isManualDisconnectRef.current = true;
    isConnectingRef.current = false;
    isServerErrorStoppedRef.current = false; // 수동 종료 시 서버 에러 상태 초기화

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }

    if (eventSource) {
      eventSource.close();
      actions.setEventSource(null);
    }

    actions.setReconnectAttempts(0);
    actions.setConnectionStatus("disconnected");

    if (onConnectionStatusChangeRef.current) {
      onConnectionStatusChangeRef.current("disconnected");
    }
  }, [eventSource, actions]);

  // 재연결
  const reconnect = useCallback(() => {
    console.log("[HOOK] : 수동 재연결 시도");
    actions.setReconnectAttempts(reconnectAttempts + 1);
    actions.setShowConnectionError(false);
    // 수동 재연결 시 서버 에러 상태 초기화
    isServerErrorStoppedRef.current = false;
    connectInternal();
  }, [connectInternal, actions, reconnectAttempts]);

  // 자동 연결 Effect (의존성 최적화)
  useEffect(() => {
    if (
      connectionStatus === "disconnected" &&
      !isConnectingRef.current &&
      !isManualDisconnectRef.current &&
      !isServerErrorStoppedRef.current // 서버 에러 상태가 아닐 때만 자동 연결
    ) {
      console.log("[HOOK] : 자동 연결 시도");
      const timer = setTimeout(() => {
        connectInternal();
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [connectionStatus]); // roomId 제거하고 connectInternal 제거

  // 정리 Effect
  useEffect(() => {
    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
    };
  }, []);

  return {
    // 상태
    connectionStatus,
    reconnectAttempts,
    showConnectionError,
    messages,

    // 새로운 컨텍스트 관련
    messageContext,
    allMessageContexts,

    // 액션
    connect,
    disconnect,
    reconnect,

    // 유틸리티
    addMessage: useCallback(
      (message: ChatMessage) =>
        roomId ? actions.addMessage(roomId, message) : null,
      [actions, roomId],
    ),
    isConnected: connectionStatus === "connected",

    // 서버 에러 상태 확인 (필요시 사용)
    isServerErrorStopped: isServerErrorStoppedRef.current,
  };
};
