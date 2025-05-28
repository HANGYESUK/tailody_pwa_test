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
  tableData: T[];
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
}

/**
 * 데이터 테이블의 상태 관리를 위한 커스텀 훅
 * 페이지네이션(선택적)과 아이템 선택 관련 로직을 제공합니다.
 */
function useDataTableState<T extends { id: string | number }>({
  page = 1,
  size = 5,
  allPagesLength = 0,
  onClickNextPage,
  onClickPrevPage,
  onClickPageNum,
  isLoading = false,
  initialSelectedItems = [],
  tableData,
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

  // 행 ID 추출 함수를 내부에서 정의
  const getRowId = useCallback((item: T) => {
    return item.id.toString();
  }, []);

  // 페이지네이션 데이터 계산
  const paginatedData = useMemo(() => {
    if (!usePagination) {
      return tableData; // 페이지네이션 미사용시 전체 데이터 반환
    }
    return tableData.slice(page * size, (page + 1) * size);
  }, [tableData, page, size, usePagination]);

  // 표시할 페이지 번호 계산
  const { totalPages, pageList } = useMemo(() => {
    if (!usePagination) {
      return { totalPages: 0, pageList: [] }; // 페이지네이션 미사용시 빈 배열
    }

    // 기본 페이지 번호 배열
    const pageNumbers: number[] = [];

    // 현재 페이지 기준으로 -2, +2 범위의 페이지 번호 계산
    let startPage = Math.max(1, page - 2);
    const endPage = Math.min(
      allPagesLength ? allPagesLength : Math.ceil(tableData.length / size),
      startPage + 4,
    );

    // 5개 페이지가 노출되도록 조정
    if (endPage - startPage < 4 && startPage > 1) {
      startPage = Math.max(1, endPage - 4);
    }

    // 페이지 번호 배열 생성
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return { totalPages: pageNumbers.length, pageList: pageNumbers };
  }, [tableData, page, size, allPagesLength, usePagination]);

  // 페이지 변경 핸들러
  const handlePageChange = useCallback(
    (page: number) => {
      if (!usePagination) return; // 페이지네이션 미사용시 무시
      if (page < 0 || page > totalPages) return;
      if (onClickPageNum) onClickPageNum(page);
    },
    [onClickPageNum, totalPages, usePagination],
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

        // 현재 선택된 항목 + 새로 선택될 항목의 수가 전체 데이터 수와 동일한지 확인
        const updatedSelectedCount =
          selectedItems.filter((id) => id !== itemId).length + 1;
        return updatedSelectedCount === paginatedData.length;
      });
    },
    [selectedItems, paginatedData, getRowId],
  );

  // 전체 선택/해제 핸들러
  const handleSelectAll = useCallback(() => {
    if (isAllSelected) {
      // 전체 선택 해제
      setSelectedItems([]);
    } else {
      // 전체 선택 (페이지네이션 사용시 현재 페이지만, 미사용시 전체 데이터)
      const allItemIds = paginatedData.map(getRowId);
      setSelectedItems(allItemIds);
    }
    setIsAllSelected(!isAllSelected);
  }, [isAllSelected, paginatedData, getRowId]);

  // 선택 초기화
  const handleResetSelected = useCallback(() => {
    setSelectedItems([]);
    setIsAllSelected(false);
  }, []);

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
  };
}

export default useDataTableState;
