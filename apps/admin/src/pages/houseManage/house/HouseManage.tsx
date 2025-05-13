import React, { FormEvent, useState } from "react";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Badge, Button, Option, Text } from "../../../../../../packages/ui/src";
import DataTable, { Column } from "@/components/common/DataTable.tsx";
import useDataTableState from "@/hook/useDataTableState.ts";
import houses, { HouseManageDataType } from "@/constants/HOUSE_MANAGE_MOCK.ts";

const HouseManage = () => {
  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState({
    ownerName: "",
    activeState: "",
  });

  const [page, setPage] = useState(0);

  const [isSearchQueryOpen, setIsSearchQueryOpen] = useState(false);

  // 로딩 상태 관리
  const [isTestLoading, setIsTestLoading] = useState(false);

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
  } = useDataTableState<HouseManageDataType>({
    page: page,
    onClickNextPage: () => setPage((prev) => prev + 1),
    onClickPrevPage: () => setPage((prev) => prev - 1),
    onClickPageNum: (newPage) => setPage(newPage),
    isLoading: isTestLoading,
    tableData: houses,
  });

  const activeOptions: Option[] = [
    {
      label: "정상",
      value: "ACTIVE",
    },
    {
      label: "비정상",
      value: "ERROR",
    },
  ];

  // 컬럼 정의
  const columns: Column<HouseManageDataType>[] = [
    {
      key: "serialNum",
      title: "시리얼 번호",
      render: (user) => (
        <div className="text-sm font-medium text-gray-900">
          {user.serialNum}
        </div>
      ),
    },
    {
      key: "nodeId",
      title: "노드 아이디",
    },
    {
      key: "productModel",
      title: "제품 모델",
    },
    {
      key: "ownerInfo",
      title: "소유자 정보",
      render: (user) => (
        <div className={"flex flex-col items-start"}>
          <Text variant={"label"}>{user.ownerInfo.name}</Text>
          <Text variant={"secondary"} className={"text-sm font-semibold"}>
            {user.ownerInfo.role}
          </Text>
        </div>
      ),
    },
    {
      key: "activeState",
      title: "활성화 상태",
      align: "center",
      render: (user) => (
        <Badge status={user.activeState ? "success" : "error"}>
          {user.activeState ? "정상" : "비정상"}
        </Badge>
      ),
    },
    {
      key: "sensorState",
      title: "센서상태",
      render: (user) => (
        <Badge status={user.sensorState ? "success" : "error"}>
          {user.sensorState ? "정상" : "비정상"}
        </Badge>
      ),
    },
  ];

  // 검색 제출 핸들러
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsTestLoading(true);

    // 실제로는 API 호출
    setTimeout(() => {
      setIsTestLoading(false);
      // 검색 결과 처리
    }, 1000);
  };

  // 검색 초기화 핸들러
  const handleReset = () => {
    setSearchQuery({
      ownerName: "",
      activeState: "",
    });
  };

  return (
    <div>
      <FunctionLayout title="하우스 관리" description={`총 ${houses.length}개`}>
        <div className={"flex gap-2"}>
          <Button
            variant={"ghost"}
            className={"px-4 py-2 rounded-md bg-white"}
            size={"sm"}
            onClick={() => setIsSearchQueryOpen((prev) => !prev)}
          >
            검색필터
          </Button>
          <Button
            variant={"ghost"}
            className={"font-bold rounded-md bg-white"}
            size={"sm"}
          >
            삭제
          </Button>
          <Button className={"px-4 py-2 rounded-md"} size={"sm"}>
            하우스 등록
          </Button>
        </div>
      </FunctionLayout>
      {isSearchQueryOpen && (
        <SearchLayout
          searchQueryProps={{
            ownerName: {
              label: "소유자 이름",
              type: "input",
              config: {
                value: searchQuery.ownerName,
                onChange: (e) =>
                  setSearchQuery((prev) => {
                    return {
                      ...prev,
                      ownerName: e.target.value,
                    };
                  }),
              },
            },
            activeState: {
              label: "활성화 상태",
              type: "select",
              config: {
                value: searchQuery.activeState,
                onValueChange: (option) => {
                  setSearchQuery((prev) => {
                    return {
                      ...prev,
                      activeState: option,
                    };
                  });
                },
                options: activeOptions,
              },
            },
          }}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />
      )}

      <DataTable<HouseManageDataType>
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

export default HouseManage;
