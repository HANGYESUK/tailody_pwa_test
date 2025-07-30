import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  ReactNode,
} from "react";
import { useConnection } from "@/hook/useConnection.ts";
import { ChatMessage, ConnectionStatus } from "@/stores/connectionStore.ts";

type RequestMessage = { chatRoomId: number } & ChatMessage;

interface ConnectionContextType {
  connectionStatus: ConnectionStatus;
  showConnectionError: boolean;
  reconnectAttempts: number;
  messages: ChatMessage[];
  messageContext: any;
  allMessageContexts: any[];
  isConnected: boolean;

  // 액션
  connect: () => void;
  disconnect: () => void;
  reconnect: () => void;

  // 메시지 수신 콜백 등록/해제
  registerMessageCallback: (
    roomId: number | null,
    callback: (message: ChatMessage) => void,
  ) => void;
  unregisterMessageCallback: (roomId: number | null) => void;
  registerConnectionCallback: (
    callback: (status: ConnectionStatus) => void,
  ) => void;
  unregisterConnectionCallback: () => void;
}

interface ConnectionProviderProps {
  children: ReactNode;
}

const ConnectionContext = createContext<ConnectionContextType | null>(null);

// 콜백 저장소
const messageCallbacks = new Map<
  number | null,
  (message: ChatMessage) => void
>();
let connectionCallback: ((status: ConnectionStatus) => void) | null = null;

export const ConnectionProvider = ({ children }: ConnectionProviderProps) => {
  // 전역 메시지 처리 함수
  const handleGlobalMessageReceived = useCallback((message: ChatMessage) => {
    console.log("[CONTEXT] 전역 메시지 수신:", message);

    // 모든 등록된 콜백 실행
    messageCallbacks.forEach((callback, roomId) => {
      if (roomId === null || roomId === (message as any).chatRoomId) {
        console.log(`[CONTEXT] roomId ${roomId}에 대한 콜백 실행`);
        callback(message);
      }
    });
  }, []);

  // 전역 연결 상태 처리 함수
  const handleGlobalConnectionStatusChange = useCallback(
    (status: ConnectionStatus) => {
      console.log("[CONTEXT] 전역 연결 상태 변경:", status);

      if (connectionCallback) {
        connectionCallback(status);
      }
    },
    [],
  );

  // useConnection 훅을 한 번만 실행
  const connection = useConnection({
    roomId: null, // 전역이므로 특정 방 지정하지 않음
    onMessageReceived: handleGlobalMessageReceived,
    onConnectionStatusChange: handleGlobalConnectionStatusChange,
  });

  // 메시지 콜백 등록
  const registerMessageCallback = useCallback(
    (roomId: number | null, callback: (message: ChatMessage) => void) => {
      console.log(`[CONTEXT] 메시지 콜백 등록 - roomId: ${roomId}`);
      messageCallbacks.set(roomId, callback);
    },
    [],
  );

  // 메시지 콜백 해제
  const unregisterMessageCallback = useCallback((roomId: number | null) => {
    console.log(`[CONTEXT] 메시지 콜백 해제 - roomId: ${roomId}`);
    messageCallbacks.delete(roomId);
  }, []);

  // 연결 상태 콜백 등록
  const registerConnectionCallback = useCallback(
    (callback: (status: ConnectionStatus) => void) => {
      console.log("[CONTEXT] 연결 상태 콜백 등록");
      connectionCallback = callback;
    },
    [],
  );

  // 연결 상태 콜백 해제
  const unregisterConnectionCallback = useCallback(() => {
    console.log("[CONTEXT] 연결 상태 콜백 해제");
    connectionCallback = null;
  }, []);

  const contextValue: ConnectionContextType = {
    ...connection,
    registerMessageCallback,
    unregisterMessageCallback,
    registerConnectionCallback,
    unregisterConnectionCallback,
  };

  return (
    <ConnectionContext.Provider value={contextValue}>
      {children}
    </ConnectionContext.Provider>
  );
};

export const useConnectionContext = () => {
  const context = useContext(ConnectionContext);
  if (!context) {
    throw new Error(
      "useConnectionContext must be used within ConnectionProvider",
    );
  }
  return context;
};

export interface UseRoomConnectionProps {
  roomId: number | null;
  onMessageReceived?: (message: ChatMessage) => void;
  onConnectionStatusChange?: (status: ConnectionStatus) => void;
}

export const useRoomConnection = ({
  roomId,
  onMessageReceived,
  onConnectionStatusChange,
}: UseRoomConnectionProps) => {
  const context = useConnectionContext();

  useEffect(() => {
    if (onMessageReceived) {
      context.registerMessageCallback(roomId, onMessageReceived);
      return () => context.unregisterMessageCallback(roomId);
    }
  }, [context, roomId, onMessageReceived]);

  useEffect(() => {
    if (onConnectionStatusChange) {
      context.registerConnectionCallback(onConnectionStatusChange);
      return () => context.unregisterConnectionCallback();
    }
  }, [context, onConnectionStatusChange]);

  return {
    connectionStatus: context.connectionStatus,
    showConnectionError: context.showConnectionError,
    reconnectAttempts: context.reconnectAttempts,
    isConnected: context.isConnected,
    reconnect: context.reconnect,
    connect: context.connect,
    disconnect: context.disconnect,
  };
};
