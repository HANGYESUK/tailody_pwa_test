import { useState, useCallback, useMemo, useEffect } from "react";

interface UseDataTableStateProps<T> {
  /** 초기 페이지 번호 */
  page?: number;
  /** 모든 페이지 갯수 */
  allPagesLength?: number;
  /** 초기 아이템 노출 갯수 */
  size?: number;
  /** 다음 페이지 클릭 */
  onClickNextPage?: () => void;
  /** 이전 페이지 클릭 */
  onClickPrevPage?: () => void;
  /** 페이지 클릭 */
  onClickPageNum?: (page: number) => void;
  /** 로딩 상태 */
  isLoading?: boolean;
  /** 초기 선택된 아이템 ID 배열 */
  initialSelectedItems?: string[];
  /** 데이터 배열 */
  tableData?: T[];
  /** 페이지네이션 사용 여부 */
  usePagination?: boolean;
}

interface UseDataTableStateReturn<T> {
  /** 페이지네이션 적용된 데이터 (페이지네이션 미사용시 전체 데이터) */
  paginatedData: T[];
  /** 현재 페이지 번호 */
  pageList: number[];
  /** 선택된 아이템 ID 배열 */
  selectedItems: string[];
  /** 모든 아이템이 선택되었는지 여부 */
  isAllSelected: boolean;
  /** 다음 페이지 변경 핸들러 */
  handleNextPage: () => void;
  /** 이전 페이지 변경 핸들러 */
  handlePrevPage: () => void;
  /** 페이지 변경 핸들러 */
  handlePageChange: (page: number) => void;
  /** 행 선택 핸들러 */
  handleSelectRow: (item: T, isSelected: boolean) => void;
  /** 전체 선택 핸들러 */
  handleSelectAll: () => void;
  /** 선택 초기화 핸들러 */
  handleResetSelected: () => void;
  /** 행 ID 추출 함수 */
  getRowId: (item: T) => string;
  /** 로딩 상태 */
  isDatTableLoading?: boolean;
  /** 전체 페이지 수 */
  totalPages: number;
  /** 현재 페이지 (0-based) */
  currentPage: number;
}

/**
 * 데이터 테이블의 상태 관리를 위한 커스텀 훅
 * 페이지네이션(선택적)과 아이템 선택 관련 로직을 제공합니다.
 */
function useDataTableState<T extends { id: string | number }>({
  page = 0, // 0부터 시작하도록 수정
  size = 5,
  allPagesLength = 0,
  onClickNextPage,
  onClickPrevPage,
  onClickPageNum,
  isLoading = false,
  initialSelectedItems = [],
  tableData = [], // 기본값을 빈 배열로 설정
  usePagination = true,
}: UseDataTableStateProps<T>): UseDataTableStateReturn<T> {
  const [selectedItems, setSelectedItems] =
    useState<string[]>(initialSelectedItems);
  const [isAllSelected, setIsAllSelected] = useState<boolean>(false);
  const [isDatTableLoading, setIsDatTableLoading] =
    useState<boolean>(isLoading);

  useEffect(() => {
    setIsDatTableLoading(isLoading);
  }, [isLoading]);

  // 안전한 테이블 데이터 처리
  const safeTableData = useMemo(() => {
    return Array.isArray(tableData) ? tableData : [];
  }, [tableData]);

  // 행 ID 추출 함수를 내부에서 정의
  const getRowId = useCallback((item: T) => {
    return item.id.toString();
  }, []);

  // 페이지네이션 데이터 계산
  const paginatedData = useMemo(() => {
    if (!usePagination) {
      return safeTableData; // 페이지네이션 미사용시 전체 데이터 반환
    }

    // 페이지 범위 검증
    const startIndex = page * size;
    const endIndex = (page + 1) * size;

    // 시작 인덱스가 데이터 길이를 초과하지 않도록 검증
    if (startIndex >= safeTableData.length && safeTableData.length > 0) {
      return [];
    }

    return safeTableData.slice(startIndex, endIndex);
  }, [safeTableData, page, size, usePagination]);

  // 표시할 페이지 번호 계산
  const { totalPages, pageList } = useMemo(() => {
    if (!usePagination) {
      return { totalPages: 0, pageList: [] }; // 페이지네이션 미사용시 빈 배열
    }

    // 전체 페이지 수 계산
    const calculatedTotalPages = Math.ceil(safeTableData.length / size);
    const actualTotalPages = allPagesLength || calculatedTotalPages;

    // 페이지가 0개인 경우 처리
    if (actualTotalPages === 0) {
      return { totalPages: 0, pageList: [] };
    }

    // 기본 페이지 번호 배열
    const pageNumbers: number[] = [];

    // 현재 페이지 기준으로 -2, +2 범위의 페이지 번호 계산 (0-based를 1-based로 변환)
    let startPage = Math.max(1, page - 1); // page.tsx + 1 - 2
    const endPage = Math.min(actualTotalPages, startPage + 4);

    // 5개 페이지가 노출되도록 조정
    if (endPage - startPage < 4 && startPage > 1) {
      startPage = Math.max(1, endPage - 4);
    }

    // 페이지 번호 배열 생성 (1-based)
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return { totalPages: actualTotalPages, pageList: pageNumbers };
  }, [safeTableData, page, size, allPagesLength, usePagination]);

  // 페이지 변경 핸들러
  const handlePageChange = useCallback(
    (newPage: number) => {
      if (!usePagination) return; // 페이지네이션 미사용시 무시

      // 페이지 범위 검증 (0-based)
      const maxPage = Math.ceil(safeTableData.length / size) - 1;
      if (newPage < 0 || newPage > maxPage) return;

      if (onClickPageNum) onClickPageNum(newPage);
    },
    [onClickPageNum, safeTableData.length, size, usePagination],
  );

  // 다음 페이지 변경 핸들러
  const handleNextPage = useCallback(() => {
    if (!usePagination) return; // 페이지네이션 미사용시 무시
    if (onClickNextPage) onClickNextPage();
  }, [onClickNextPage, usePagination]);

  // 이전 페이지 변경 핸들러
  const handlePrevPage = useCallback(() => {
    if (!usePagination) return; // 페이지네이션 미사용시 무시
    if (onClickPrevPage) onClickPrevPage();
  }, [onClickPrevPage, usePagination]);

  // 행 선택 핸들러
  const handleSelectRow = useCallback(
    (item: T, isSelected: boolean) => {
      const itemId = getRowId(item);

      setSelectedItems((prevSelected) => {
        if (isSelected) {
          // 이미 선택된 아이템이면 추가하지 않음
          if (prevSelected.includes(itemId)) {
            return prevSelected;
          }
          return [...prevSelected, itemId];
        } else {
          // 선택 해제
          return prevSelected.filter((id) => id !== itemId);
        }
      });

      // 모든 아이템 선택 여부 확인
      setIsAllSelected(() => {
        if (!isSelected) {
          return false; // 하나라도 선택 취소되면 전체 선택은 false
        }

        // 현재 선택된 항목 + 새로 선택될 항목의 수가 현재 페이지 데이터 수와 동일한지 확인
        const currentPageItemIds = paginatedData.map(getRowId);
        const updatedSelectedCount =
          selectedItems.filter(
            (id) => currentPageItemIds.includes(id) && id !== itemId,
          ).length + 1;

        return updatedSelectedCount === paginatedData.length;
      });
    },
    [selectedItems, paginatedData, getRowId],
  );

  // 전체 선택/해제 핸들러
  const handleSelectAll = useCallback(() => {
    if (isAllSelected) {
      // 현재 페이지의 모든 항목을 선택 해제
      const currentPageItemIds = paginatedData.map(getRowId);
      setSelectedItems((prev) =>
        prev.filter((id) => !currentPageItemIds.includes(id)),
      );
    } else {
      // 현재 페이지의 모든 항목을 선택
      const currentPageItemIds = paginatedData.map(getRowId);
      setSelectedItems((prev) => {
        const newSelected = [...prev];
        currentPageItemIds.forEach((id) => {
          if (!newSelected.includes(id)) {
            newSelected.push(id);
          }
        });
        return newSelected;
      });
    }
    setIsAllSelected(!isAllSelected);
  }, [isAllSelected, paginatedData, getRowId]);

  // 선택 초기화
  const handleResetSelected = useCallback(() => {
    setSelectedItems([]);
    setIsAllSelected(false);
  }, []);

  // 현재 페이지의 모든 항목이 선택되었는지 확인
  useEffect(() => {
    if (paginatedData.length === 0) {
      setIsAllSelected(false);
      return;
    }

    const currentPageItemIds = paginatedData.map(getRowId);
    const allCurrentPageSelected = currentPageItemIds.every((id) =>
      selectedItems.includes(id),
    );

    setIsAllSelected(allCurrentPageSelected);
  }, [paginatedData, selectedItems, getRowId]);

  return {
    paginatedData,
    pageList,
    selectedItems,
    isAllSelected,
    handleNextPage,
    handlePrevPage,
    handlePageChange,
    handleSelectRow,
    handleSelectAll,
    handleResetSelected,
    getRowId,
    isDatTableLoading,
    totalPages,
    currentPage: page,
  };
}

export default useDataTableState;
