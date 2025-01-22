"use client";

import { useIsMobile } from "./useIsMobile";

export default function useScreenWidth() {
  const isMobile = useIsMobile();
  return isMobile ? "w-full min-w-[375px] max-w-[500px]" : "w-[375px]";
}
