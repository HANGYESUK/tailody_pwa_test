import { HeaderData, useHeaderStore } from "@/stores/headerData";
import { useEffect } from "react";

/**
 * 주어진 헤더 데이터를 사용하여 헤더를 업데이트하는 훅입니다.
 */
export default function useHeaderUpdate(headerData: HeaderData) {
  const setHeader = useHeaderStore((state) => state.setHeader);

  useEffect(() => {
    setHeader(headerData);

    return () => setHeader();
  }, [setHeader, headerData]);
}
