// 1. 패키지 설치
// npm install hls.js
// npm install @types/hls.js --save-dev

import { Button, Card, Text } from "@repo/ui";
import * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Hls, { ErrorTypes, Events } from "hls.js";

interface StreamingSectionProps {
  isLoading: boolean;
  streamUrl?: string | null;
}

type StreamStatus =
  | "idle"
  | "loading"
  | "playing"
  | "error"
  | "paused"
  | "stopped";

interface StreamError {
  type: string;
  details: string;
  message: string;
}

const StreamingSection = ({ isLoading, streamUrl }: StreamingSectionProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsRef = useRef<Hls | null>(null);
  const [streamStatus, setStreamStatus] = useState<StreamStatus>("idle");
  const [error, setError] = useState<StreamError | null>(null);
  const [bufferInfo, setBufferInfo] = useState({ length: 0, health: 0 });

  // 토큰 가져오기 (localStorage에서)
  const getToken = useCallback(() => {
    try {
      return localStorage.getItem("token") || "";
    } catch (error) {
      console.warn("[HLS] 토큰 가져오기 실패:", error);
      return "";
    }
  }, []);

  // URL에 토큰 추가하는 함수
  const addTokenToUrl = useCallback(
    (url: string): string => {
      if (!url) return url;

      try {
        const urlObj = new URL(url);
        const token = getToken();

        // 이미 token이 있는지 확인
        if (urlObj.searchParams.has("token")) {
          console.log("[HLS] URL에 이미 토큰이 포함되어 있음");
          return url;
        }

        // token이 있으면 추가
        if (token) {
          urlObj.searchParams.set("token", token);
          console.log("[HLS] URL에 토큰 추가:", urlObj.toString());
          return urlObj.toString();
        } else {
          console.warn("[HLS] 토큰이 없어서 원본 URL 사용");
          return url;
        }
      } catch (error) {
        console.error("[HLS] URL 토큰 추가 실패:", error);
        return url;
      }
    },
    [getToken],
  );

  // 버퍼 상태 모니터링
  const monitorBuffer = useCallback(() => {
    if (!videoRef.current) return;

    const video = videoRef.current;
    const buffered = video.buffered;
    const currentTime = video.currentTime;

    let bufferLength = 0;
    for (let i = 0; i < buffered.length; i++) {
      if (buffered.start(i) <= currentTime && buffered.end(i) > currentTime) {
        bufferLength = buffered.end(i) - currentTime;
        break;
      }
    }

    const health = Math.min(100, (bufferLength / 10) * 100); // 10초를 100%로 계산
    setBufferInfo({ length: bufferLength, health });
  }, []);

  // HLS 에러 처리
  const handleHlsError = useCallback((event: any, data: any) => {
    console.error("[HLS] Error:", data);

    const errorInfo: StreamError = {
      type: data.type,
      details: data.details,
      message: data.reason || "Unknown error",
    };

    setError(errorInfo);

    if (data.fatal) {
      switch (data.type) {
        case ErrorTypes.NETWORK_ERROR:
          console.log("[HLS] 네트워크 에러 - 재시도 중...");
          setStreamStatus("loading");

          // 3초 후 재시도
          setTimeout(() => {
            if (hlsRef.current) {
              hlsRef.current.startLoad();
            }
          }, 3000);
          break;

        case ErrorTypes.MEDIA_ERROR:
          console.log("[HLS] 미디어 에러 - 복구 시도 중...");
          setStreamStatus("loading");

          if (hlsRef.current) {
            hlsRef.current.recoverMediaError();
          }
          break;

        default:
          console.error("[HLS] 복구 불가능한 에러");
          setStreamStatus("error");

          if (hlsRef.current) {
            hlsRef.current.destroy();
            hlsRef.current = null;
          }
          break;
      }
    }
  }, []);

  // HLS 스트림 초기화 - 의존성 최소화
  const initializeHlsStream = useCallback(
    async (hlsUrl: string) => {
      if (!videoRef.current) return;

      const video = videoRef.current;

      try {
        // 기존 HLS 인스턴스 정리
        if (hlsRef.current) {
          hlsRef.current.destroy();
          hlsRef.current = null;
        }

        setStreamStatus("loading");
        setError(null);

        // HLS 지원 여부 확인
        if (Hls.isSupported()) {
          console.log("[HLS] HLS.js 사용");

          // HLS 인스턴스 생성
          const hls = new Hls({
            debug: process.env.NODE_ENV === "development", // 개발 환경에서만 디버그
            enableWorker: true,
            lowLatencyMode: true,
            maxBufferLength: 30,
            maxMaxBufferLength: 60,
            maxBufferSize: 60 * 1000 * 1000, // 60MB
            maxBufferHole: 0.5,
            liveSyncDuration: 3,
            liveMaxLatencyDuration: 10,
            backBufferLength: 90,
            // 네트워크 재시도 설정
            manifestLoadingTimeOut: 10000,
            manifestLoadingMaxRetry: 3,
            levelLoadingTimeOut: 10000,
            levelLoadingMaxRetry: 3,
            fragLoadingTimeOut: 20000,
            fragLoadingMaxRetry: 3,
          });

          hlsRef.current = hls;

          // HLS 이벤트 리스너 등록
          hls.on(Events.MEDIA_ATTACHED, () => {
            console.log("[HLS] 미디어 연결됨");
          });

          hls.on(Events.MANIFEST_PARSED, (event, data) => {
            console.log("[HLS] 매니페스트 파싱 완료", data);
            setStreamStatus("playing");

            // 자동 재생 시도
            video.play().catch((err) => {
              console.warn("[HLS] 자동 재생 실패:", err);
              setStreamStatus("paused");
            });
          });

          hls.on(Events.FRAG_LOADING, (event, data) => {
            console.log(`[HLS] 세그먼트 로딩: ${data.frag.sn}`);
          });

          hls.on(Events.FRAG_LOADED, (event, data) => {
            console.log(`[HLS] 세그먼트 로드 완료: ${data.frag.sn}`);
          });

          hls.on(Events.LEVEL_SWITCHING, (event, data) => {
            console.log(`[HLS] 품질 변경: 레벨 ${data.level}`);
          });

          // 에러 핸들러를 인라인으로 처리하여 의존성 제거
          hls.on(Events.ERROR, (event: any, data: any) => {
            console.error("[HLS] Error:", data);

            const errorInfo: StreamError = {
              type: data.type,
              details: data.details,
              message: data.reason || "Unknown error",
            };

            setError(errorInfo);

            if (data.fatal) {
              switch (data.type) {
                case ErrorTypes.NETWORK_ERROR:
                  console.log("[HLS] 네트워크 에러 - 재시도 중...");
                  setStreamStatus("loading");

                  setTimeout(() => {
                    if (hlsRef.current) {
                      hlsRef.current.startLoad();
                    }
                  }, 3000);
                  break;

                case ErrorTypes.MEDIA_ERROR:
                  console.log("[HLS] 미디어 에러 - 복구 시도 중...");
                  setStreamStatus("loading");

                  if (hlsRef.current) {
                    hlsRef.current.recoverMediaError();
                  }
                  break;

                default:
                  console.error("[HLS] 복구 불가능한 에러");
                  setStreamStatus("error");

                  if (hlsRef.current) {
                    hlsRef.current.destroy();
                    hlsRef.current = null;
                  }
                  break;
              }
            }
          });

          // 소스 로드 및 비디오 연결
          hls.loadSource(hlsUrl);
          hls.attachMedia(video);
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          // iOS Safari - 네이티브 HLS
          console.log("[HLS] 네이티브 HLS 사용");

          video.src = hlsUrl;

          const handleLoadedMetadata = () => {
            console.log("[HLS] 네이티브 HLS 로드 완료");
            setStreamStatus("playing");
            video.play().catch((err) => {
              console.warn("[HLS] 네이티브 자동 재생 실패:", err);
              setStreamStatus("paused");
            });
          };

          const handleNativeError = () => {
            setError({
              type: "NATIVE_ERROR",
              details: "NATIVE_HLS_ERROR",
              message: "네이티브 HLS 재생 오류",
            });
            setStreamStatus("error");
          };

          video.addEventListener("loadedmetadata", handleLoadedMetadata, {
            once: true,
          });
          video.addEventListener("error", handleNativeError);

          // cleanup을 위해 이벤트 리스너 제거 함수 저장
          hlsRef.current = {
            destroy: () => {
              video.removeEventListener("loadedmetadata", handleLoadedMetadata);
              video.removeEventListener("error", handleNativeError);
              video.src = "";
            },
          } as any;
        } else {
          throw new Error("HLS가 지원되지 않는 브라우저입니다");
        }
      } catch (err) {
        console.error("[HLS] 초기화 오류:", err);
        setError({
          type: "INIT_ERROR",
          details: "INITIALIZATION_FAILED",
          message: err instanceof Error ? err.message : "스트림 초기화 실패",
        });
        setStreamStatus("error");
      }
    },
    [], // 의존성 배열을 빈 배열로 변경
  );

  // 스트림 정지 - 상태만 변경하여 버튼 텍스트 변경
  const stopStream = useCallback(() => {
    console.log("[HLS] 스트림 정지 (일시정지)");

    if (videoRef.current) {
      videoRef.current.pause();
    }

    setStreamStatus("stopped");
  }, []);

  // 스트림 재시작 - stopped 상태에서 재생 재개
  const restartStream = useCallback(() => {
    console.log("[HLS] 스트림 재시작");

    if (streamUrl) {
      const token = getToken();
      let hlsUrl = streamUrl;

      // 토큰 추가 로직을 인라인으로 처리
      try {
        const urlObj = new URL(streamUrl);
        if (!urlObj.searchParams.has("token") && token) {
          urlObj.searchParams.set("token", token);
          hlsUrl = urlObj.toString();
        }
      } catch (error) {
        console.error("[HLS] URL 토큰 추가 실패:", error);
      }

      // 이미 연결된 상태라면 재생만 재개
      if (hlsRef.current && videoRef.current) {
        setStreamStatus("playing");
        videoRef.current.play().catch((err) => {
          console.warn("[HLS] 재생 재개 실패:", err);
          setStreamStatus("paused");
        });
        return;
      }

      // 연결이 끊어진 상태라면 다시 초기화
      setStreamStatus("idle");
      initializeHlsStream(hlsUrl);
    }
  }, [streamUrl, getToken, initializeHlsStream]);

  // 비디오 이벤트 핸들러
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => {
      console.log("[VIDEO] 재생 시작");
      setStreamStatus("playing");
    };

    const handlePause = () => {
      console.log("[VIDEO] 일시정지");
      // 사용자가 정지 버튼을 누른 경우가 아니라면 paused 상태로 변경
      if (streamStatus !== "stopped") {
        setStreamStatus("paused");
      }
    };

    const handleWaiting = () => {
      console.log("[VIDEO] 버퍼링 중...");
    };

    const handleCanPlay = () => {
      console.log("[VIDEO] 재생 준비 완료");
    };

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);
    video.addEventListener("waiting", handleWaiting);
    video.addEventListener("canplay", handleCanPlay);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("waiting", handleWaiting);
      video.removeEventListener("canplay", handleCanPlay);
    };
  }, [streamStatus]);

  // 버퍼 모니터링
  useEffect(() => {
    if (streamStatus !== "playing") return;

    const interval = setInterval(monitorBuffer, 1000);
    return () => clearInterval(interval);
  }, [streamStatus, monitorBuffer]);

  // 스트림 자동 시작 - 토큰 추가 로직을 인라인으로 처리
  useEffect(() => {
    if (streamUrl && streamStatus !== "stopped") {
      const token = getToken();
      let hlsUrl = streamUrl;

      // 토큰 추가 로직을 인라인으로 처리
      try {
        const urlObj = new URL(streamUrl);
        if (!urlObj.searchParams.has("token") && token) {
          urlObj.searchParams.set("token", token);
          hlsUrl = urlObj.toString();
        }
      } catch (error) {
        console.error("[HLS] URL 토큰 추가 실패:", error);
      }

      initializeHlsStream(hlsUrl);
    }
  }, [streamUrl, getToken, initializeHlsStream]);

  // 컴포넌트 언마운트 시 정리
  useEffect(() => {
    return () => {
      console.log("[HLS] 컴포넌트 언마운트 - 정리");
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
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
                입실 상태가 아닙니다
              </Text>
            </div>
            <div>
              <Text size="xs" className="text-gray-400">
                입실을 진행해주세요
              </Text>
            </div>
          </div>
        </div>
      );
    }

    if (streamStatus === "error") {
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
              onClick={restartStream}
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
        {streamStatus === "loading" && (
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
        {streamStatus === "stopped" && (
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

        {/* 버퍼 상태 표시 (개발 환경) */}
        {process.env.NODE_ENV === "development" &&
          streamStatus === "playing" && (
            <div className="absolute top-2 left-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
              Buffer: {bufferInfo.length.toFixed(1)}s (
              {bufferInfo.health.toFixed(0)}%)
            </div>
          )}
      </div>
    );
  };

  // 상태 인디케이터
  const getStatusIndicator = () => {
    // streamUrl이 없으면 "입실 필요" 상태
    if (!streamUrl) {
      return {
        color: "bg-blue-500",
        text: "입실이 필요합니다",
        animate: false,
      };
    }

    switch (streamStatus) {
      case "playing":
        return { color: "bg-green-500", text: "실시간 재생 중", animate: true };
      case "loading":
        return { color: "bg-yellow-500", text: "연결 중...", animate: true };
      case "error":
        return { color: "bg-red-500", text: "연결 오류", animate: false };
      case "paused":
        return { color: "bg-gray-500", text: "일시정지", animate: false };
      case "stopped":
        return { color: "bg-gray-400", text: "정지됨", animate: false };
      default:
        return { color: "bg-gray-400", text: "대기 중", animate: false };
    }
  };

  const statusIndicator = getStatusIndicator();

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
          <Button variant="light" size="sm" className="min-w-fit">
            상세 보기
          </Button>

          <div className="flex gap-2">
            {/* streamUrl이 없으면 버튼을 표시하지 않음 */}
            {streamUrl && (
              <>
                {/* 에러 상태일 때 재시도 버튼 */}
                {streamStatus === "error" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={restartStream}
                    className="text-blue-600 border-blue-600"
                  >
                    재시도
                  </Button>
                )}

                {/* 정지된 상태일 때 재시도 버튼 */}
                {streamStatus === "stopped" && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={restartStream}
                    className="text-blue-600 border-blue-600"
                  >
                    재시도
                  </Button>
                )}

                {/* 재생/로딩/일시정지 상태일 때 정지 버튼 */}
                {(streamStatus === "playing" ||
                  streamStatus === "paused" ||
                  streamStatus === "loading") && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={stopStream}
                    className="text-red-600 border-red-600"
                  >
                    정지
                  </Button>
                )}
              </>
            )}
          </div>
        </div>

        {/* 디버그 정보 - 에러 상태일 때만 표시 */}
        {process.env.NODE_ENV === "development" &&
          streamStatus === "error" &&
          streamUrl && (
            <div className="mt-2 p-2 bg-red-50 rounded text-xs font-mono border border-red-200">
              <div className="text-red-600 font-bold mb-2">
                🚨 에러 디버그 정보
              </div>
              <div>원본 URL: {streamUrl}</div>
              <div>
                토큰 추가된 URL:{" "}
                {(() => {
                  try {
                    const token = getToken();
                    const urlObj = new URL(streamUrl);
                    if (!urlObj.searchParams.has("token") && token) {
                      urlObj.searchParams.set("token", token);
                      return urlObj.toString();
                    }
                    return streamUrl;
                  } catch {
                    return streamUrl;
                  }
                })()}
              </div>
              <div>Status: {streamStatus}</div>
              {error && (
                <div className="text-red-600 mt-2">
                  <div>Error Type: {error.type}</div>
                  <div>Error Details: {error.details}</div>
                  <div>Error Message: {error.message}</div>
                </div>
              )}
              {bufferInfo.length > 0 && (
                <div className="text-blue-600 mt-1">
                  Buffer: {bufferInfo.length.toFixed(1)}s (
                  {bufferInfo.health.toFixed(0)}%)
                </div>
              )}
            </div>
          )}
      </div>
    </Card>
  );
};

export default StreamingSection;
