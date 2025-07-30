import { HeaderStore, useHeaderStore } from "@/stores/headerStore.ts";
import { useEffect } from "react";

/**
 * 헤더를 관리하는 훅입니다.
 * 헤더 데이터 업데이트와 헤더 표시/숨김을 제어할 수 있습니다.
 */
export default function useHeader(headerData?: HeaderStore) {
  const setHeader = useHeaderStore((state) => state.setHeader);
  const isHeaderShow = useHeaderStore((state) => state.isHeaderShow);
  const updateHeaderShow = useHeaderStore((state) => state.updateHeaderShow);

  useEffect(() => {
    if (headerData) {
      setHeader(headerData);
    }

    return () => {
      // 컴포넌트 언마운트 시 헤더를 기본 상태로 리셋
      setHeader();
      updateHeaderShow(true); // 헤더 표시 상태도 기본값으로 리셋
    };
  }, [setHeader, updateHeaderShow, headerData]);

  return {
    isHeaderShow,
    updateHeaderShow,
    setHeader,
  };
}
