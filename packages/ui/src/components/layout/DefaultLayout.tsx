"use client";

import React from "react";
import { cn } from "../../lib/utils";
import { useIsMobile } from "../../hooks/useIsMobile";
import { Toaster } from "react-hot-toast";

interface DefaultLayoutProps {
  children: React.ReactNode;
  className?: string;
}

const DefaultLayout = ({ children, className }: DefaultLayoutProps) => {
  const isMobile = useIsMobile();

  if (isMobile === undefined) return null; // 로딩 중일 때는 렌더링하지 않음

  return (
    <div className="flex min-h-screen justify-center bg-white px-2 py-6">
      <div
        className={cn(
          "relative w-full",
          isMobile ? "min-w-[375px] max-w-[500px]" : "w-[375px]",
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
