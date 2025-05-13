import React, { FormEvent, useState } from "react";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Button, Option } from "../../../../../packages/ui/src";
import DataTable, { Column } from "@/components/common/DataTable.tsx";
import users, { UserManageDataType } from "@/constants/USER_MANAGE_MOCK.ts";
import useDataTableState from "@/hook/useDataTableState.ts";
import UserModal from "@/pages/userManage/modal/UserModal.tsx";
import ConfirmModal from "@/components/common/ConfirmModal.tsx";

const UserManagePage = () => {
  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState({
    name: "",
    email: "",
    role: "",
  });

  // 모달 상태 관리
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isOpenUserModal, setIsOpenUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<
    UserManageDataType | undefined
  >();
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

  // 사용자 삭제 처리 핸들러
  const handleDeleteUsers = () => {
    // 선택된 사용자 삭제 처리
    handleResetSelected();
    setIsDeleteConfirmOpen(false);
    console.log("사용자 삭제 됨");
  };

  // 사용자 수정 핸들러
  const handleEditUser = (user: UserManageDataType) => {
    setSelectedUser(user);
    setIsOpenUserModal(true);
  };

  // 컬럼 정의
  const columns: Column<UserManageDataType>[] = [
    {
      key: "name",
      title: "사용자",
      render: (user) => (
        <div
          onClick={() => handleEditUser(user)}
          className="text-sm font-medium text-gray-900 cursor-pointer"
        >
          {user.name}
        </div>
      ),
    },
    {
      key: "role",
      title: "권한",
      render: (user) => (
        <span
          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
            user.role === "ADMIN"
              ? "bg-brand-600 text-white"
              : "bg-blue-500 text-white"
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
              disabled={selectedItems.length === 0}
              size={"sm"}
              onClick={() => setIsDeleteConfirmOpen(true)}
            >
              삭제
            </Button>
            <Button
              className={"px-4 py-2 rounded-md"}
              size={"sm"}
              onClick={() => setIsOpenUserModal(true)}
            >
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

        <DataTable<UserManageDataType>
          data={paginatedData}
          columns={columns}
          isLoading={isDatTableLoading}
          pageList={pageList}
          currentPage={page}
          handleNextPage={handleNextPage}
          handlePrevPage={handlePrevPage}
          handlePageChange={handlePageChange}
          selectedItems={selectedItems}
          onSelectRow={handleSelectRow}
          onSelectAll={handleSelectAll}
          isAllSelected={isAllSelected}
          onResetSelected={handleResetSelected}
          getRowId={getRowId}
        />

        <ConfirmModal
          open={isDeleteConfirmOpen}
          onClickConfirm={handleDeleteUsers}
          title={"선택한 사용자를 삭제하시겠습니까?"}
          onClose={() => setIsDeleteConfirmOpen(false)}
        />

        <UserModal
          open={isOpenUserModal}
          userFormData={selectedUser}
          onClose={() => {
            setSelectedUser(undefined);
            setIsOpenUserModal(false);
          }}
          title={"사용자 수정"}
        />
      </div>
    </div>
  );
};

export default UserManagePage;
