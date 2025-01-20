"use client";

import React from "react";
import { cn } from "../../lib/utils";
import { useIsMobile } from "../../hooks/useIsMobile";

interface DefaultLayoutProps {
  children: React.ReactNode;
  className?: string;
}

const DefaultLayout = ({ children, className }: DefaultLayoutProps) => {
  const isMobile = useIsMobile();

  if (isMobile === undefined) return null; // 로딩 중일 때는 렌더링하지 않음

  return (
    <div className="flex min-h-screen justify-center bg-white px-4 py-6">
      <div
        className={cn(
          "relative w-full",
          isMobile ? "min-w-[375px] max-w-[500px]" : "w-[375px]",
          "bg-white",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
};

DefaultLayout.displayName = "RootLayout";

export { DefaultLayout };
