import { Button } from "@repo/ui";
import React, { useState } from "react";
import DataTable, { Column } from "@/components/common/DataTable.tsx";
import useDataTableState from "@/hook/useDataTableState.ts";
import houseUsageHistory, {
  HouseUsageHistoryDataType,
} from "@/constants/house/USAGEHISTORY_MOCK_DATA.ts";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import SearchLayout from "@/components/layout/SearchLayout.tsx";

const UsageHistoryTab = () => {
  const [page, setPage] = useState(0);
  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState({
    userName: "",
    manager: "",
  });

  // 검색 초기화 핸들러 - 이벤트 버블링 방지
  const handleReset = (e?: React.MouseEvent | React.FormEvent) => {
    // 이벤트가 있다면 기본 동작과 버블링을 방지
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    setSearchQuery({
      userName: "",
      manager: "",
    });
  };

  // 검색 제출 핸들러 - 이벤트 버블링 방지
  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    console.log("searchSubmit", searchQuery);
  };

  // 로딩 상태 관리
  const [isTestLoading, setIsTestLoading] = useState(false);
  // 검색 바
  const [isSearchQueryOpen, setIsSearchQueryOpen] = useState(false);

  const {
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
  } = useDataTableState<HouseUsageHistoryDataType>({
    page: page,
    onClickNextPage: () => setPage((prev) => prev + 1),
    onClickPrevPage: () => setPage((prev) => prev - 1),
    onClickPageNum: (newPage) => setPage(newPage),
    isLoading: isTestLoading,
    tableData: houseUsageHistory,
  });

  // 컬럼 정의
  const columns: Column<HouseUsageHistoryDataType>[] = [
    {
      key: "userName",
      title: "사용자명",
      render: (usageHistory) => (
        <div className="text-sm font-medium text-gray-900">
          {usageHistory.userName}
        </div>
      ),
    },
    {
      key: "phone",
      title: "휴대전화",
    },
    {
      key: "checkInAt",
      title: "입실 시간",
      align: "left",
    },
    {
      key: "checkOutAt",
      title: "퇴실 시간",
      align: "left",
    },
    {
      key: "useTime",
      title: "이용 시간",
      align: "left",
    },
    {
      key: "manager",
      title: "담당자",
      align: "left",
    },
    {
      key: "note",
      title: "비고",
      align: "left",
    },
  ];

  return (
    <div className={"w-full"}>
      <div className="flex justify-between items-center">
        <FunctionLayout
          title="이용기록"
          description={`총 ${houseUsageHistory.length}개`}
        >
          <div className={"flex gap-2"}>
            <Button
              variant={"outline"}
              className={"px-4 py-2 rounded-md bg-white"}
              size={"sm"}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsSearchQueryOpen((prev) => !prev);
              }}
            >
              검색필터
            </Button>
            <Button
              variant={"outline"}
              className={"font-bold rounded-md bg-white"}
              size={"sm"}
              disabled={selectedItems.length === 0}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                // 삭제 로직 구현
              }}
            >
              삭제
            </Button>
          </div>
        </FunctionLayout>
      </div>
      {isSearchQueryOpen && (
        <SearchLayout
          searchQueryProps={{
            userPhone: {
              label: "사용자 연락처",
              type: "input",
              config: {
                value: searchQuery.userName,
                onChange: (e) =>
                  setSearchQuery((prev) => {
                    return {
                      ...prev,
                      userName: e.target.value,
                    };
                  }),
              },
            },
            manager: {
              label: "담당자",
              type: "input",
              config: {
                value: searchQuery.manager,
                onChange: (e) =>
                  setSearchQuery((prev) => {
                    return {
                      ...prev,
                      manager: e.target.value,
                    };
                  }),
              },
            },
          }}
          onSubmit={handleSearchSubmit}
          onReset={handleReset}
        />
      )}
      <DataTable<HouseUsageHistoryDataType>
        data={paginatedData}
        columns={columns}
        isLoading={isDatTableLoading}
        pageList={pageList}
        currentPage={page}
        handleNextPage={handleNextPage}
        handlePrevPage={handlePrevPage}
        handlePageChange={handlePageChange}
        selectable={true}
        selectedItems={selectedItems}
        onSelectRow={handleSelectRow}
        onSelectAll={handleSelectAll}
        isAllSelected={isAllSelected}
        onResetSelected={handleResetSelected}
        getRowId={getRowId}
      />
    </div>
  );
};

export default UsageHistoryTab;
