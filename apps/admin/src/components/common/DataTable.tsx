import React, { isValidElement, ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Button,
  Checkbox,
  LoadingComponent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../../../packages/ui/src";

export interface Column<T> {
  /** 칼럼 고유 식별자 */
  key: string;
  /** 칼럼 헤더에 표시될 타이틀 */
  title: string;
  /** 데이터 렌더링 함수 (커스텀 렌더링 가능) */
  render?: (item: T) => React.ReactNode;
  /** 셀 너비 (CSS 값) */
  width?: string;
  /** 셀 정렬 방향 */
  align?: "left" | "center" | "right";
  /** 행의 onClick */
  onClick?: () => void;
}

export interface DataTableProps<T> {
  /** 테이블에 표시할 데이터 배열 */
  data: T[];
  /** 컬럼 정의 배열 */
  columns: Column<T>[];
  /** 페이지 리스트 */
  pageList: number[];
  /** 로딩 상태 여부 */
  isLoading?: boolean;
  /** 전체 아이템 개수 (서버 페이지네이션 사용 시) */
  totalItems?: number;
  /** 페이지 당 아이템 개수 */
  size?: number;
  /** 현재 페이지 번호 */
  currentPage?: number;
  /** 페이지 변경 이벤트 핸들러 */
  onPageChange?: (page: number) => void;
  /** 다음 페이지 변경 핸들러 */
  handleNextPage: () => void;
  /** 이전 페이지 변경 핸들러 */
  handlePrevPage: () => void;
  /** 이전 페이지 변경 핸들러 */
  handlePageChange: (num: number) => void;
  /** 선택 기능 활성화 여부 */
  selectable?: boolean;
  /** 선택된 행 식별자 배열 */
  selectedItems?: string[];
  /** 행 선택 변경 이벤트 핸들러 */
  onSelectionChange?: (selectedIds: string[]) => void;
  /** 비어있을 때 표시할 메시지 */
  emptyMessage?: string;
  /** 전체 선택 핸들러 */
  onSelectAll?: () => void;
  /** 행 선택 핸들러 */
  onSelectRow?: (item: T, isSelected: boolean) => void;
  /** 선택 초기화 핸들러 */
  onResetSelected?: () => void;
  /** 모든 항목이 선택되었는지 여부 */
  isAllSelected?: boolean;
  /** 행 클릭 이벤트 핸들러 */
  onRowClick?: (item: T) => void;
  /** 커스텀 CSS 클래스 */
  className?: string;
  /** 행 키 추출 함수 */
  getRowId: (item: T) => string;
}

/**
 * DataTable 컴포넌트 - 데이터 표시, 페이지네이션, 선택 기능 등이 포함된 테이블
 */
function DataTable<T>({
  data = [],
  columns = [],
  pageList,
  isLoading = false,
  currentPage = 1,
  handleNextPage,
  handlePrevPage,
  handlePageChange,
  selectable = true,
  selectedItems = [],
  emptyMessage = "데이터가 없습니다.",
  onSelectAll,
  onSelectRow,
  onResetSelected,
  isAllSelected = false,
  onRowClick,
  className = "",
  getRowId,
}: DataTableProps<T>) {
  const goPrevPage = () => {
    handlePrevPage();
  };

  const goNextPage = () => {
    handleNextPage();
  };

  if (isLoading) {
    return (
      <LoadingComponent
        text="데이터를 불러오는 중입니다..."
        size="lg"
        color="primary"
      />
    );
  }

  console.log("data", data);

  return (
    <div className="w-full">
      <div className="rounded-md border">
        <div className="overflow-x-auto">
          <Table isLoading={isLoading} className={className}>
            <TableHeader>
              <TableRow className="bg-gray-50">
                {selectable && (
                  <TableHead className="w-[40px] py-2 px-6">
                    <Checkbox
                      checked={isAllSelected}
                      onCheckedChange={onSelectAll}
                      disabled={isLoading}
                    />
                  </TableHead>
                )}

                {columns.map((column) => (
                  <TableHead
                    key={column.key}
                    style={{ width: column.width }}
                    className={`py-2 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider ${
                      column.align ? `text-${column.align}` : "text-left"
                    }`}
                  >
                    {column.title}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={selectable ? columns.length + 1 : columns.length}
                    className="h-24 text-center"
                  >
                    {emptyMessage}
                  </TableCell>
                </TableRow>
              ) : (
                data.map((item, index) => (
                  <TableRow
                    key={getRowId(item) || index}
                    onClick={() => onRowClick?.(item)}
                    className={`${onRowClick ? "cursor-pointer" : ""} ${
                      !selectedItems.includes(getRowId(item))
                        ? "bg-white"
                        : "bg-gray-50"
                    }`}
                  >
                    {selectable && (
                      <TableCell className="py-2 px-6 whitespace-nowrap">
                        <Checkbox
                          checked={selectedItems.includes(getRowId(item))}
                          onCheckedChange={(checked) => {
                            if (onSelectRow) {
                              onSelectRow(item, checked as boolean);
                            }
                          }}
                          disabled={isLoading}
                        />
                      </TableCell>
                    )}

                    {columns.map((column) => (
                      <TableCell
                        key={`${getRowId(item)}-${column.key}`}
                        className={`py-4 px-6 whitespace-wrap ${
                          column.align ? `text-${column.align}` : ""
                        }`}
                      >
                        <div className="flex items-start">
                          {column.render
                            ? column.render(item)
                            : defaultRender<T>(
                                item,
                                column.key,
                                column.onClick,
                              )}
                        </div>
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* 페이지네이션 */}
      {pageList.length > 1 && (
        <div className="flex justify-center mt-4">
          <div className="inline-flex rounded-md" aria-label="Pagination">
            <Button
              className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
              onClick={goPrevPage}
              disabled={currentPage === 0 || isLoading}
            >
              <ChevronLeft className="h-4 w-4 mr-1" />
              이전
            </Button>

            {pageList.map((pageNum) => (
              <Button
                key={pageNum}
                variant={"ghost"}
                className={`relative inline-flex items-center px-4 py-2 ${
                  pageNum === currentPage + 1 && "bg-blue-50 text-blue-600"
                } hover:bg-gray-50 text-sm font-medium`}
                onClick={() => {
                  handlePageChange(pageNum - 1);
                  if (onResetSelected) onResetSelected();
                }}
                disabled={isLoading}
              >
                {pageNum}
              </Button>
            ))}

            <Button
              variant={"ghost"}
              className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
              onClick={goNextPage}
              disabled={currentPage === pageList.length - 1 || isLoading}
            >
              다음
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

/// TODO default로 렌더링하는 함수 추후 필요시 외부 함수로 변경 필요 25.04.15
function defaultRender<T>(
  item: T,
  columnKey: string,
  onClick?: () => void,
): React.ReactNode {
  // 객체가 아닌 경우 또는 null인 경우 처리
  if (item === null || item === undefined || typeof item !== "object") {
    return <div onClick={onClick}>-</div>;
  }

  // item을 객체로 타입 단언(Type Assertion)
  const itemObj = item as Record<string, ReactNode>;

  // 일반 속성 접근
  const value = itemObj[columnKey];

  // 값이 null 또는 undefined인 경우
  if (value === null || value === undefined) {
    return <div onClick={onClick}>-</div>;
  }

  // BigInt 타입 처리
  if (typeof value === "bigint") {
    return <div onClick={onClick}>{String(value)}</div>;
  }

  // 기본 타입 및 ReactElement 처리
  if (
    typeof value === "string" ||
    typeof value === "number" ||
    typeof value === "boolean" ||
    isValidElement(value)
  ) {
    return <div onClick={onClick}>{value}</div>;
  }

  // 최종 안전장치: 모든 값을 문자열로 변환
  return <div onClick={onClick}>{String(value)}</div>;
}
export default DataTable;
