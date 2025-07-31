import { Button, Card, Text } from "@repo/ui";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { Events } from "hls.js";
import { useHLSStream } from "@/hook/useHLSStream.ts";

interface StreamingSectionProps {
  isLoading: boolean;
  streamUrl?: string | null;
  onClickBottomBtn: () => void;
}

interface StreamError {
  type: string;
  details: string;
  message: string;
}

const StreamingSection = ({
  isLoading,
  streamUrl,
  onClickBottomBtn,
}: StreamingSectionProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [error, setError] = useState<StreamError | null>(null);

  const {
    streamStatus,
    error: hlsError,
    isPlaying,
    play,
    pause,
    restart,
    getStatusInfo,
  } = useHLSStream({
    videoRef,
    streamUrl,
  });

  // HLS 훅의 에러를 로컬 상태로 동기화
  useEffect(() => {
    if (hlsError) {
      setError(hlsError);
    }
  }, [hlsError]);

  // 컴포넌트 언마운트 시 정리 (필요시)
  useEffect(() => {
    return () => {
      // 필요한 경우 추가적인 정리 작업
    };
  }, []);

  // 상태별 UI 렌더링
  const renderVideoContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center text-gray-500">
            <div className="w-12 h-12 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
            <Text size="sm" bold className="mb-1">
              스트림 준비 중...
            </Text>
            <Text size="xs">스트림 키를 가져오는 중</Text>
          </div>
        </div>
      );
    }

    // streamUrl이 없는 경우 - 입실 상태가 아님
    if (!streamUrl) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center text-gray-500">
            <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-gray-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>
            <div>
              <Text size="sm" bold className="mb-1 text-gray-600">
                스트리밍 상태가 아닙니다
              </Text>
            </div>
            <div>
              <Text size="xs" className="text-gray-400">
                스트리밍을 진행해주세요
              </Text>
            </div>
          </div>
        </div>
      );
    }

    if (streamStatus === Events.ERROR) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center text-gray-500">
            <div className="w-16 h-16 bg-red-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>
            <Text size="sm" bold className="mb-1 text-red-600">
              {error?.message || "스트림 연결 오류"}
            </Text>
            <Text size="xs" className="mb-4 text-gray-400">
              {error?.details || "동영상을 재생할 수 없습니다"}
            </Text>
            <Button
              variant="outline"
              size="sm"
              onClick={restart}
              className="text-blue-600 border-blue-600"
            >
              다시 시도
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="relative w-full h-full">
        <video
          ref={videoRef}
          className="w-full h-full object-cover rounded-xl"
          muted
          playsInline
          style={{ backgroundColor: "#000" }}
        />

        {/* 버퍼링 오버레이 */}
        {streamStatus === Events.MANIFEST_LOADING && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-xl">
            <div className="text-center text-white">
              <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <Text size="sm" className="text-white">
                버퍼링 중...
              </Text>
            </div>
          </div>
        )}

        {/* 정지 상태 오버레이 */}
        {streamStatus === Events.MEDIA_ATTACHING && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-xl">
            <div className="text-center text-white">
              <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 10l4.5 2L9 14V10z"
                  />
                </svg>
              </div>
              <Text size="sm" className="text-white">
                스트림이 정지되었습니다
              </Text>
            </div>
          </div>
        )}
      </div>
    );
  };

  // 상태 인디케이터 - useHLSStream의 getStatusInfo 사용
  const statusIndicator = getStatusInfo();

  return (
    <Card className="flex flex-col gap-2 h-full" isLoading={isLoading}>
      <div className="p-4 pb-2 flex-shrink-0 h-full flex flex-col gap-2">
        {/* 헤더 */}
        <div className="flex justify-between items-center mb-4">
          <Text variant="label" size="lg">
            실시간 영상
          </Text>
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 ${statusIndicator.color} rounded-full ${statusIndicator.animate ? "animate-pulse" : ""}`}
            ></div>
            <Text size="sm" className="text-gray-500">
              {statusIndicator.text}
            </Text>
          </div>
        </div>

        {/* 비디오 영역 */}
        <div className="flex-1 bg-black rounded-xl overflow-hidden min-h-[200px]">
          {renderVideoContent()}
        </div>

        {/* 컨트롤 영역 */}
        <div className="flex justify-between items-center flex-shrink-0">
          <div className="flex gap-2">
            {/* streamUrl이 없으면 버튼을 표시하지 않음 */}
            {streamUrl && (
              <>
                {/* 정지된 상태일 때 재시도 버튼 */}
                {streamStatus === Events.ERROR ||
                  streamStatus === Events.DESTROYING ||
                  (streamStatus === Events.MEDIA_ATTACHING && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={restart}
                      className="text-blue-600 border-blue-600"
                    >
                      재시도
                    </Button>
                  ))}

                {/* 재생/로딩/일시정지 상태일 때 정지 버튼 */}
                {(streamStatus === Events.MANIFEST_PARSED ||
                  streamStatus === Events.MANIFEST_LOADING) && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={pause}
                    className="text-red-600 border-red-600"
                  >
                    정지
                  </Button>
                )}
              </>
            )}
            <Button
              variant="light"
              size="sm"
              onClick={() => onClickBottomBtn()}
            >
              상세보기
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StreamingSection;
