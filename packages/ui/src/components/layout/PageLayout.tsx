import React, { useEffect, useState } from "react";
import { useIsMobile } from "../../hooks/useIsMobile";
import { cn } from "../../lib/utils";
import { useLocation } from "react-use";

interface PageLayoutProps {
  children: React.ReactNode;
  className?: string;
  navExcludePaths?: string[];
  forceNavVisible?: boolean;
  showHeader?: boolean;
}

const PageLayout = ({
  children,
  className,
  navExcludePaths = [""],
  forceNavVisible,
  showHeader = true,
}: PageLayoutProps) => {
  const [navVisible, setNavVisible] = useState(true);
  const isMobile = useIsMobile();
  const { pathname } = useLocation();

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

  return (
    <main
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
