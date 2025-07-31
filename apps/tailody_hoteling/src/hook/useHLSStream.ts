import { useCallback, useEffect, useRef, useState, useMemo } from "react";
import Hls, { ErrorTypes, Events } from "hls.js";

export interface StreamError {
  type: string;
  details: string;
  message: string;
}

export type StreamStatus =
  | Events.MEDIA_DETACHED
  | Events.MANIFEST_LOADING
  | Events.MANIFEST_PARSED
  | Events.ERROR
  | Events.MEDIA_ATTACHING
  | Events.DESTROYING;

export interface UseHLSStreamOptions {
  videoRef: React.RefObject<HTMLVideoElement>;
  streamUrl?: string | null;
  autoPlay?: boolean;
  hlsConfig?: Partial<Hls["config"]>;
}

export interface UseHLSStreamReturn {
  // 상태
  streamStatus: StreamStatus;
  error: StreamError | null;
  isPlaying: boolean;

  // 액션
  play: () => Promise<void>;
  pause: () => void;
  stop: () => void;
  restart: () => void;

  // 정보
  getStatusInfo: () => {
    color: string;
    text: string;
    animate: boolean;
  };
}

export const useHLSStream = (
  options: UseHLSStreamOptions,
): UseHLSStreamReturn => {
  const { videoRef, streamUrl, autoPlay = true, hlsConfig = {} } = options;
  const hlsRef = useRef<Hls | null>(null);
  const [streamStatus, setStreamStatus] = useState<StreamStatus>(
    Events.MEDIA_DETACHED,
  );
  const [error, setError] = useState<StreamError | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const isInitializingRef = useRef(false); // 초기화 중복 방지

  // 토큰 메모이제이션 - localStorage 의존성 제거
  const token = useMemo(() => {
    try {
      if (typeof window !== "undefined") {
        return localStorage.getItem("token") || "";
      }
      return "";
    } catch (error) {
      console.warn("[HLS Hook] 토큰 가져오기 실패:", error);
      return "";
    }
  }, []); // 의존성 배열을 빈 배열로 변경

  // URL에 토큰 추가
  const addTokenToUrl = useCallback(
    (url: string): string => {
      if (!url || !token) return url;

      try {
        const urlObj = new URL(url);
        if (!urlObj.searchParams.has("token")) {
          urlObj.searchParams.set("token", token);
        }
        return urlObj.toString();
      } catch (error) {
        console.error("[HLS Hook] URL 토큰 추가 실패:", error);
        return url;
      }
    },
    [token],
  );

  // HLS 스트림 초기화
  const initializeHlsStream = useCallback(
    async (hlsUrl: string) => {
      if (!videoRef.current || isInitializingRef.current) return;

      isInitializingRef.current = true;
      const video = videoRef.current;

      try {
        // 기존 HLS 인스턴스 정리
        if (hlsRef.current) {
          hlsRef.current.destroy();
          hlsRef.current = null;
        }

        setStreamStatus(Events.MANIFEST_LOADING);
        setError(null);

        const finalUrl = addTokenToUrl(hlsUrl);

        // HLS 지원 여부 확인
        if (Hls.isSupported()) {
          const defaultConfig = {
            debug: process.env.NODE_ENV === "development",
            enableWorker: true,
            lowLatencyMode: true,
            maxBufferLength: 30,
            maxMaxBufferLength: 60,
            maxBufferSize: 60 * 1000 * 1000,
            maxBufferHole: 0.5,
            liveSyncDuration: 3,
            liveMaxLatencyDuration: 10,
            backBufferLength: 90,
            manifestLoadingTimeOut: 10000,
            manifestLoadingMaxRetry: 3,
            levelLoadingTimeOut: 10000,
            levelLoadingMaxRetry: 3,
            fragLoadingTimeOut: 20000,
            fragLoadingMaxRetry: 3,
          };

          const hls = new Hls({ ...defaultConfig, ...hlsConfig });
          hlsRef.current = hls;

          // 이벤트 리스너 등록
          hls.on(Events.MANIFEST_PARSED, () => {
            setStreamStatus(Events.MANIFEST_PARSED);
            isInitializingRef.current = false;
            if (autoPlay) {
              video.play().catch(() => {
                setStreamStatus(Events.MEDIA_ATTACHING);
              });
            }
          });

          hls.on(Events.ERROR, (event, data) => {
            isInitializingRef.current = false;
            const errorInfo: StreamError = {
              type: data.type,
              details: data.details,
              message: data.reason || "Unknown error",
            };

            setError(errorInfo);

            if (data.fatal) {
              switch (data.type) {
                case ErrorTypes.NETWORK_ERROR:
                  setStreamStatus(Events.MANIFEST_LOADING);
                  setTimeout(() => {
                    if (hlsRef.current) {
                      hlsRef.current.startLoad();
                    }
                  }, 3000);
                  break;

                case ErrorTypes.MEDIA_ERROR:
                  setStreamStatus(Events.MANIFEST_LOADING);
                  if (hlsRef.current) {
                    hlsRef.current.recoverMediaError();
                  }
                  break;

                default:
                  setStreamStatus(Events.ERROR);
                  if (hlsRef.current) {
                    hlsRef.current.destroy();
                    hlsRef.current = null;
                  }
                  break;
              }
            }
          });

          hls.loadSource(finalUrl);
          hls.attachMedia(video);
        } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
          // iOS Safari 네이티브 HLS
          video.src = finalUrl;

          const handleLoadedMetadata = () => {
            setStreamStatus(Events.MANIFEST_PARSED);
            isInitializingRef.current = false;
            if (autoPlay) {
              video.play().catch(() => {
                setStreamStatus(Events.MEDIA_ATTACHING);
              });
            }
          };

          const handleNativeError = () => {
            isInitializingRef.current = false;
            setError({
              type: "NATIVE_ERROR",
              details: "NATIVE_HLS_ERROR",
              message: "네이티브 HLS 재생 오류",
            });
            setStreamStatus(Events.ERROR);
          };

          video.addEventListener("loadedmetadata", handleLoadedMetadata, {
            once: true,
          });
          video.addEventListener("error", handleNativeError);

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
        isInitializingRef.current = false;
        setError({
          type: "INIT_ERROR",
          details: "INITIALIZATION_FAILED",
          message: err instanceof Error ? err.message : "스트림 초기화 실패",
        });
        setStreamStatus(Events.ERROR);
      }
    },
    [addTokenToUrl, autoPlay, hlsConfig],
  );

  // 비디오 제어 함수들
  const play = useCallback(async () => {
    if (videoRef.current && streamStatus !== Events.MANIFEST_LOADING) {
      try {
        await videoRef.current.play();
        setIsPlaying(true);
        setStreamStatus(Events.MANIFEST_PARSED);
      } catch (err) {
        setError({
          type: "PLAY_ERROR",
          details: "PLAY_FAILED",
          message: err instanceof Error ? err.message : "재생 실패",
        });
        setStreamStatus(Events.ERROR);
      }
    }
  }, [streamStatus]);

  const pause = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
      setStreamStatus(Events.MEDIA_ATTACHING);
    }
  }, []);

  const stop = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    setStreamStatus(Events.DESTROYING);
  }, []);

  const restart = useCallback(() => {
    if (streamUrl && !isInitializingRef.current) {
      // 이미 연결된 상태라면 재생만 재개
      if (hlsRef.current && videoRef.current && streamStatus !== Events.ERROR) {
        play();
        return;
      }
      // 연결이 끊어진 상태라면 다시 초기화
      setStreamStatus(Events.MEDIA_DETACHED);
      initializeHlsStream(streamUrl);
    }
  }, [streamUrl, initializeHlsStream, play, streamStatus]);

  // 상태 정보 제공
  const getStatusInfo = useCallback(() => {
    if (!streamUrl) {
      return {
        color: "bg-blue-500",
        text: "스트리밍 진행이 필요합니다",
        animate: false,
      };
    }

    switch (streamStatus) {
      case Events.MANIFEST_PARSED:
        return { color: "bg-green-500", text: "실시간 재생 중", animate: true };
      case Events.MANIFEST_LOADING:
        return { color: "bg-yellow-500", text: "연결 중...", animate: true };
      case Events.ERROR:
        return { color: "bg-red-500", text: "연결 오류", animate: false };
      case Events.MEDIA_ATTACHING:
        return { color: "bg-gray-500", text: "일시정지", animate: false };
      case Events.DESTROYING:
        return { color: "bg-gray-400", text: "정지됨", animate: false };
      default:
        return { color: "bg-gray-400", text: "대기 중", animate: false };
    }
  }, [streamUrl, streamStatus]);

  // 비디오 이벤트 리스너
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => {
      if (streamStatus !== Events.DESTROYING) {
        setIsPlaying(false);
      }
    };

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, [streamStatus]);

  // 스트림 자동 시작 - streamUrl 변경시에만 실행
  useEffect(() => {
    if (
      streamUrl &&
      streamStatus === Events.MEDIA_DETACHED &&
      !isInitializingRef.current
    ) {
      initializeHlsStream(streamUrl);
    }
  }, [streamUrl]); // streamStatus와 initializeHlsStream 의존성 제거

  // 컴포넌트 언마운트 시 정리
  useEffect(() => {
    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
      isInitializingRef.current = false;
    };
  }, []);

  return {
    streamStatus,
    error,
    isPlaying,
    play,
    pause,
    stop,
    restart,
    getStatusInfo,
  };
};
