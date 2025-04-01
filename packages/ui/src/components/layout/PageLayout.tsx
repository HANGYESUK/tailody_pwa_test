import React, { useEffect, useState, useRef } from "react";
import { useIsMobile } from "../../hooks/useIsMobile";
import { cn } from "../../lib/utils";
import { useLocation } from "react-use";
import { Loader2 } from "lucide-react";

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  navExcludePaths?: string[];
  forceNavVisible?: boolean;
  showHeader?: boolean;
  onRefresh?: () => Promise<void>; // 새로고침 핸들러 추가
  disablePullToRefresh?: boolean; // 새로고침 기능 비활성화 옵션 추가
}

const PageLayout = ({
  children,
  className,
  navExcludePaths = [""],
  forceNavVisible,
  showHeader = true,
  onRefresh,
  disablePullToRefresh = false,
}: PageLayoutProps) => {
  const [navVisible, setNavVisible] = useState(true);
  const isMobile = useIsMobile();
  const { pathname } = useLocation();

  // Pull-to-refresh 관련 상태와 참조
  const refreshRef = useRef<HTMLElement>(null);
  const isRefreshing = useRef(false);
  const [refreshProgress, setRefreshProgress] = useState(0);
  const [startY, setStartY] = useState(0);
  const REFRESH_THRESHOLD = 100; // 새로고침을 트리거하는 px 단위 당김 거리

  useEffect(() => {
    if (forceNavVisible !== undefined) {
      setNavVisible(forceNavVisible);
      return;
    }

    if (!pathname) return;

    const pathParts = pathname.split("/").filter(Boolean);
    const isExcludePath = navExcludePaths.some((path) =>
      pathname.includes(path),
    );
    const shouldShowNav =
      pathname === "/" || (!isExcludePath && pathParts.length <= 1);

    setNavVisible(shouldShowNav);
  }, [pathname, navExcludePaths, forceNavVisible]);

  // Pull-to-refresh 관련 이벤트 핸들러
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (window.scrollY === 0 && !disablePullToRefresh) {
      // 페이지 상단에 있고 pull-to-refresh가 활성화된 경우에만 시작점 설정
      setStartY(e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (
      startY === 0 ||
      window.scrollY > 0 ||
      isRefreshing.current ||
      disablePullToRefresh
    )
      return;

    const currentY = e.touches[0].clientY;
    const diff = currentY - startY;

    if (diff > 0) {
      // 아래로 당기는 경우에만 처리
      const newProgress = Math.min(100, (diff / REFRESH_THRESHOLD) * 100);
      setRefreshProgress(newProgress);

      // 브라우저 기본 스크롤 방지
      e.preventDefault();
    }
  };

  const handleTouchEnd = async () => {
    if (
      !disablePullToRefresh &&
      refreshProgress >= 100 &&
      !isRefreshing.current &&
      onRefresh
    ) {
      // 충분히 당겼을 때 새로고침 시작
      isRefreshing.current = true;

      try {
        // 데이터 새로고침 (부모 컴포넌트에서 제공한 함수 호출)
        await onRefresh();

        // 임의로 지연시간 추가 (사용자 경험을 위해)
        await new Promise((resolve) => setTimeout(resolve, 800));
      } finally {
        // 새로고침 상태 초기화
        isRefreshing.current = false;
        setRefreshProgress(0);
        setStartY(0);
      }
    } else {
      // 충분히 당기지 않았을 때 초기화
      setRefreshProgress(0);
      setStartY(0);
    }
  };

  return (
    <main
      ref={refreshRef as React.RefObject<HTMLDivElement>}
      onTouchStart={!disablePullToRefresh ? handleTouchStart : undefined}
      onTouchMove={!disablePullToRefresh ? handleTouchMove : undefined}
      onTouchEnd={!disablePullToRefresh ? handleTouchEnd : undefined}
      /* ios 디바이스 대응 패딩 */
      className={cn(
        "relative",
        // 메인 컨텐츠 영역의 기본 스타일
        "flex flex-1 flex-col overflow-y-auto overflow-x-hidden bg-white", // 흰색 배경, 세로 스크롤 허용, 가로 스크롤 방지, 남은 공간 채움

        // iOS 스크롤 동작 제어
        "overscroll-contain", // 스크롤 끝에서 바운스 효과 방지
        "-webkit-overflow-scrolling: touch", // iOS에서 부드러운 스크롤 지원

        // 디바이스 높이 계산 (safe area 고려)
        "h-[calc(100dvh-constant(safe-area-inset-top)-constant(safe-area-inset-bottom))]", // 구형 iOS: 전체 높이에서 상단과 하단 safe area 제외
        "h-[calc(100dvh-env(safe-area-inset-top)-env(safe-area-inset-bottom))]", // 신형 iOS: 전체 높이에서 상단과 하단 safe area 제외

        // 상단 여백 설정 (노치, 상태바 영역)
        "mt-[constant(safe-area-inset-top)]", // 구형 iOS: 상단 safe area 만큼 마진
        "mt-[env(safe-area-inset-top)]", // 신형 iOS: 상단 safe area 만큼 마진

        // 헤더 고려한 상단 패딩
        "pt-[calc(48px+env(safe-area-inset-top))]", // 헤더 높이(48px) + safe area 만큼 상단 패딩

        // 바텀 네비게이션 조건부 패딩
        {
          // 네비게이션이 보이는 경우
          "pb-[calc(constant(safe-area-inset-bottom)+63px)]": navVisible, // 구형 iOS: 바텀 네비게이션(63px) + safe area 만큼 하단 패딩
          "pb-[calc(env(safe-area-inset-bottom)+63px)]": navVisible, // 신형 iOS: 바텀 네비게이션(63px) + safe area 만큼 하단 패딩

          // 네비게이션이 숨겨진 경우
          "pb-[constant(safe-area-inset-bottom)]": !navVisible,
          "pb-[env(safe-area-inset-bottom)]": !navVisible,
        },
      )}
    >
      {/* 당겨서 새로고침 로딩 아이콘 */}
      {refreshProgress > 0 && (
        <div className="fixed top-20% left-0 right-0 z-50 flex justify-center items-center pt-2 pb-2 bg-white/90">
          {isRefreshing.current ? (
            <div className="flex items-center justify-center">
              <Loader2 className="w-6 h-6 text-blue-500 animate-spin" />
              <span className="ml-2 text-sm text-gray-600">새로고침 중...</span>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center">
              <Loader2
                className="w-6 h-6 text-blue-500 animate-spin"
                style={{
                  opacity: refreshProgress / 100,
                }}
              />
              <span className="mt-1 text-xs text-gray-500">
                {refreshProgress < 100 ? "당겨서 새로고침" : "놓아서 새로고침"}
              </span>
            </div>
          )}
        </div>
      )}

      {/* 컨텐츠 영역 */}
      <div
        className={cn(
          "flex flex-1 flex-col p-4",
          navVisible ? "pb-10" : "pb-6",
          className,
        )}
      >
        {children}
      </div>
    </main>
  );
};

PageLayout.displayName = "PageLayout";

export { PageLayout };
