"use client";

import React from "react";
import { cn } from "../../lib/utils";
import { useIsMobile } from "../../hooks/useIsMobile";
import { Toaster } from "react-hot-toast";

interface DefaultLayoutProps {
  isMobile?: boolean;
  children: React.ReactNode;
  className?: string;
}

const DefaultLayout = ({
  isMobile,
  children,
  className,
}: DefaultLayoutProps) => {
  const isMobileMode = isMobile ? isMobile : useIsMobile();

  if (isMobileMode === undefined) return null; // 로딩 중일 때는 렌더링하지 않음

  return (
    <div className={cn("flex min-h-screen justify-center bg-white")}>
      <div
        className={cn(
          "relative w-full",
          isMobileMode ? "min-w-[375px] max-w-[430px]" : "w-full",
          "bg-white",
          className,
        )}
      >
        {children}
        <Toaster
          containerClassName="!inset-[64px] !w-full !left-0"
          toastOptions={{
            duration: 2000,
            className:
              "!w-full !m-0 px-4 py-2 !bg-black/70 !rounded-xl !backdrop-blur-sm",
          }}
        />
      </div>
    </div>
  );
};

DefaultLayout.displayName = "RootLayout";

export { DefaultLayout };
