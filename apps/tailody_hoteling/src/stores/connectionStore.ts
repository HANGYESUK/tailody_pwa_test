import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

type ConnectionStatus = "connected" | "connecting" | "disconnected";

interface ChatMessage {
  id: number;
  senderId: string;
  content: string;
  messageId?: number;
  sentAt?: string;
  createdAt: string;
}

// 새로운 메시지 컨텍스트 타입
interface MessageContext {
  chatRoomId: number;
  messages: ChatMessage[];
}

interface ConnectionState {
  connectionStatus: ConnectionStatus;
  messages: Record<number, ChatMessage[]>; // roomId별 메시지 저장 (내부적으로 유지)
  messageContexts: MessageContext[]; // 새로운 컨텍스트 형태
  reconnectAttempts: number;
  showConnectionError: boolean;
  eventSource: EventSource | null;

  // Actions
  setConnectionStatus: (status: ConnectionStatus) => void;
  addMessage: (roomId: number, message: ChatMessage) => void;
  setMessages: (roomId: number, messages: ChatMessage[]) => void;
  setReconnectAttempts: (attempts: number) => void;
  setShowConnectionError: (show: boolean) => void;
  setEventSource: (eventSource: EventSource | null) => void;
  resetRoom: (roomId: number) => void;
  reset: () => void;

  // 새로운 컨텍스트 관련 액션
  getMessageContext: (roomId: number) => MessageContext | null;
  getAllMessageContexts: () => MessageContext[];
}

export const useConnectionStore = create<ConnectionState>()(
  subscribeWithSelector((set, get) => ({
    connectionStatus: "disconnected",
    messages: {},
    messageContexts: [],
    reconnectAttempts: 0,
    showConnectionError: false,
    eventSource: null,

    setConnectionStatus: (status) => {
      const currentStatus = get().connectionStatus;
      if (currentStatus !== status) {
        console.log(`[STORE] 연결 상태 변경: ${currentStatus} -> ${status}`);
        set({ connectionStatus: status });
      }
    },

    addMessage: (roomId, message) =>
      set((state) => {
        const roomMessages = state.messages[roomId] || [];

        // 중복 체크
        const isDuplicate = roomMessages.some(
          (msg) =>
            msg.id === message.id ||
            (message.messageId && msg.messageId === message.messageId),
        );

        if (isDuplicate) {
          console.log(
            `[STORE] 중복 메시지 발견 (ID: ${message.id}), 추가하지 않음`,
          );
          return state;
        }

        console.log(
          `[STORE] 새 메시지 추가 - Room: ${roomId}, Message: ${message.id}`,
        );

        const updatedMessages = {
          ...state.messages,
          [roomId]: [message, ...roomMessages],
        };

        // 메시지 컨텍스트 업데이트
        const updatedContexts = state.messageContexts.filter(
          (ctx) => ctx.chatRoomId !== roomId,
        );
        updatedContexts.push({
          chatRoomId: roomId,
          messages: updatedMessages[roomId],
        });

        return {
          messages: updatedMessages,
          messageContexts: updatedContexts,
        };
      }),

    setMessages: (roomId, messages) => {
      console.log(`[STORE] 방 ${roomId}의 메시지 설정: ${messages.length}개`);
      set((state) => {
        const updatedMessages = {
          ...state.messages,
          [roomId]: messages,
        };

        // 메시지 컨텍스트 업데이트
        const updatedContexts = state.messageContexts.filter(
          (ctx) => ctx.chatRoomId !== roomId,
        );
        updatedContexts.push({
          chatRoomId: roomId,
          messages: messages,
        });

        return {
          messages: updatedMessages,
          messageContexts: updatedContexts,
        };
      });
    },

    setReconnectAttempts: (attempts) => {
      const currentAttempts = get().reconnectAttempts;
      if (currentAttempts !== attempts) {
        console.log(`[STORE] 재연결 시도 횟수: ${attempts}`);
        set({ reconnectAttempts: attempts });
      }
    },

    setShowConnectionError: (show) => {
      const currentShow = get().showConnectionError;
      if (currentShow !== show) {
        console.log(`[STORE] 연결 오류 표시: ${show}`);
        set({ showConnectionError: show });
      }
    },

    setEventSource: (eventSource) => {
      console.log(
        `[STORE] EventSource 설정:`,
        eventSource ? "Connected" : "Disconnected",
      );
      set({ eventSource });
    },

    resetRoom: (roomId) => {
      console.log(`[STORE] 방 ${roomId} 메시지 초기화`);
      set((state) => {
        const { [roomId]: removed, ...restMessages } = state.messages;
        const updatedContexts = state.messageContexts.filter(
          (ctx) => ctx.chatRoomId !== roomId,
        );
        return {
          messages: restMessages,
          messageContexts: updatedContexts,
        };
      });
    },

    reset: () => {
      console.log(`[STORE] 전체 상태 초기화`);
      set({
        connectionStatus: "disconnected",
        messages: {},
        messageContexts: [],
        reconnectAttempts: 0,
        showConnectionError: false,
        eventSource: null,
      });
    },

    // 새로운 컨텍스트 관련 메서드
    getMessageContext: (roomId) => {
      const state = get();
      return (
        state.messageContexts.find((ctx) => ctx.chatRoomId === roomId) || null
      );
    },

    getAllMessageContexts: () => {
      return get().messageContexts;
    },
  })),
);

// 안정적인 selector 함수들 (전역에 정의하여 재생성 방지)
const connectionStatusSelector = (state: ConnectionState) =>
  state.connectionStatus;
const connectionErrorSelector = (state: ConnectionState) =>
  state.showConnectionError;
const reconnectAttemptsSelector = (state: ConnectionState) =>
  state.reconnectAttempts;
const eventSourceSelector = (state: ConnectionState) => state.eventSource;
const messageContextsSelector = (state: ConnectionState) =>
  state.messageContexts;

// 캐싱된 selector hooks
export const useConnectionStatus = () =>
  useConnectionStore(connectionStatusSelector);
export const useConnectionError = () =>
  useConnectionStore(connectionErrorSelector);
export const useReconnectAttempts = () =>
  useConnectionStore(reconnectAttemptsSelector);
export const useEventSource = () => useConnectionStore(eventSourceSelector);

// 새로운 메시지 컨텍스트 hooks
export const useAllMessageContexts = () =>
  useConnectionStore(messageContextsSelector);

export const useMessageContext = (roomId: number | null) => {
  return useConnectionStore((state: ConnectionState) => {
    if (roomId === null) return null;
    return (
      state.messageContexts.find((ctx) => ctx.chatRoomId === roomId) || null
    );
  });
};

// 빈 배열을 상수로 정의하여 참조 안정성 확보
const EMPTY_MESSAGES: ChatMessage[] = [];

// 기존 방식 유지 (하위 호환성)
export const useRoomMessages = (roomId: number | null) => {
  return useConnectionStore((state: ConnectionState) => {
    if (roomId === null) return EMPTY_MESSAGES;
    return state.messages[roomId];
  });
};

export type { ChatMessage, ConnectionStatus, MessageContext };
