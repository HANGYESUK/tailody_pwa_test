import React, { FormEvent, useState } from "react";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Button, LoadingComponent, Option } from "@repo/ui";
import DataTable, { Column } from "@/components/common/DataTable.tsx";
import users, { UserManageDataType } from "@/constants/USER_MANAGE_MOCK.ts";
import useDataTableState from "@/hook/useDataTableState.ts";

const UserManagePage = () => {
  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState({
    name: "",
    email: "",
    role: "",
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
  } = useDataTableState<UserManageDataType>({
    page: page,
    onClickNextPage: () => setPage((prev) => prev + 1),
    onClickPrevPage: () => setPage((prev) => prev - 1),
    onClickPageNum: (newPage) => setPage(newPage),
    isLoading: isTestLoading,
    tableData: users,
  });

  const roleOptions: Option[] = [
    {
      label: "ADMIN",
      value: "ADMIN",
    },
    {
      label: "USER",
      value: "USER",
    },
  ];

  // 컬럼 정의
  const columns: Column<UserManageDataType>[] = [
    {
      key: "name",
      title: "사용자",
      render: (user) => (
        <div className="text-sm font-medium text-gray-900">{user.name}</div>
      ),
    },
    {
      key: "role",
      title: "권한",
      render: (user) => (
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            user.role === "ADMIN"
              ? "bg-green-100 text-green-800"
              : "bg-blue-100 text-blue-800"
          }`}
        >
          {user.role}
        </span>
      ),
    },
    {
      key: "email",
      title: "이메일",
    },
    {
      key: "loginCount",
      title: "로그인 횟수",
      align: "center",
    },
    {
      key: "postCount",
      title: "게시글 수",
      align: "center",
    },
    {
      key: "lastLogin",
      title: "가입일",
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
      name: "",
      email: "",
      role: "",
    });
  };

  return (
    <div className="flex flex-col w-full">
      <div className="p-6">
        <FunctionLayout
          title="사용자 목록"
          description="전체 사용자 목록입니다."
        >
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
              사용자 등록
            </Button>
          </div>
        </FunctionLayout>
        {isSearchQueryOpen && (
          <SearchLayout
            searchQueryProps={{
              name: {
                label: "이름",
                type: "input",
                config: {
                  value: searchQuery.name,
                  onChange: (e) =>
                    setSearchQuery((prev) => {
                      return {
                        ...prev,
                        name: e.target.value,
                      };
                    }),
                },
              },
              email: {
                label: "이메일",
                type: "input",
                config: {
                  value: searchQuery.email,
                  onChange: (e) =>
                    setSearchQuery((prev) => {
                      return {
                        ...prev,
                        email: e.target.value,
                      };
                    }),
                },
              },
              role: {
                label: "권한",
                type: "select",
                config: {
                  value: searchQuery.role,
                  onValueChange: (option) => {
                    setSearchQuery((prev) => {
                      return {
                        ...prev,
                        role: option,
                      };
                    });
                  },
                  options: roleOptions,
                },
              },
            }}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
        )}

        {isDatTableLoading ? (
          <LoadingComponent
            text="데이터를 불러오는 중입니다..."
            size="md"
            color="primary"
          />
        ) : (
          <DataTable<UserManageDataType>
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
        )}
      </div>
    </div>
  );
};

export default UserManagePage;
