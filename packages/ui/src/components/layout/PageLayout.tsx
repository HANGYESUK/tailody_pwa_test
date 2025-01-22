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
      className={cn(
        "relative flex flex-col",
        // 높이와 오버플로우 처리 수정
        "min-h-0 h-auto", // 최소 높이는 0으로, 실제 높이는 컨텐츠에 맞게
        "overflow-y-visible overflow-x-hidden bg-white", // 기본적으로 오버플로우 visible
        // iOS 스크롤 처리
        "overscroll-contain",
        "-webkit-overflow-scrolling: touch",
        // 안전 영역 고려
        {
          "pt-[calc(48px+env(safe-area-inset-top))]": showHeader,
          "pt-[env(safe-area-inset-top)]": !showHeader,
        },
        // 하단 네비게이션 패딩
        {
          "pb-[calc(env(safe-area-inset-bottom)+63px)]": navVisible && isMobile,
          "pb-[env(safe-area-inset-bottom)]": !navVisible || !isMobile,
        },
        className,
      )}
    >
      <div className="w-full max-w-[500px] px-4 flex flex-col flex-1">
        {children}
      </div>
    </main>
  );
};

PageLayout.displayName = "PageLayout";

export { PageLayout };
