import React, { FormEvent, useState } from "react";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Badge, Button, Option } from "../../../../../packages/ui/src";
import DataTable, { Column } from "@/components/common/DataTable.tsx";
import useDataTableState from "@/hook/useDataTableState.ts";
import notifications, {
  NotificationManageDataType,
  parsedAlertStatus,
} from "@/constants/NOTIFICATION_MANAGE_MOCK.ts";
import NotificationModal from "@/pages/notificationManage/modal/NotificationModal.tsx";
import ConfirmModal from "@/components/common/ConfirmModal.tsx";

const NotificationManagePage = () => {
  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState({
    name: "",
    email: "",
    role: "",
  });

  // 모달 상태 관리
  const [isAddNotificationModalOpen, setIsAddNotificationModalOpen] =
    useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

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
  } = useDataTableState<NotificationManageDataType>({
    page: page,
    onClickNextPage: () => setPage((prev) => prev + 1),
    onClickPrevPage: () => setPage((prev) => prev - 1),
    onClickPageNum: (newPage) => setPage(newPage),
    isLoading: isTestLoading,
    tableData: notifications,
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

  // 알림 삭제 처리 핸들러
  const handleDeleteUsers = () => {
    // 선택된 알림 삭제 처리
    handleResetSelected();
    setIsDeleteConfirmOpen(false);
    console.log("알림 삭제 됨");
  };

  // 컬럼 정의
  const columns: Column<NotificationManageDataType>[] = [
    {
      key: "title",
      title: "알림 제목",
    },
    {
      key: "content",
      title: "알림 내용",
    },
    {
      key: "status",
      title: "알림 유형",
      render: (alert) => {
        const result = parsedAlertStatus(alert);
        return (
          <Badge
            status={
              parsedAlertStatus(alert).status as "success" | "warning" | "error"
            }
          >
            {result.displayName}
          </Badge>
        );
      },
    },
    {
      key: "confirmPer",
      title: "알림 확인 비율",
      align: "left",
    },
  ];

  return (
    <div className="flex flex-col w-full">
      <div className="p-6">
        <FunctionLayout title="알림 목록" description="총 123개">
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
              disabled={selectedItems.length === 0}
              onClick={() => setIsDeleteConfirmOpen(true)}
            >
              삭제
            </Button>
            <Button
              className={"px-4 py-2 rounded-md"}
              size={"sm"}
              onClick={() => setIsAddNotificationModalOpen(true)}
            >
              알림 생성
            </Button>
          </div>
        </FunctionLayout>
        {isSearchQueryOpen && (
          <SearchLayout
            searchQueryProps={{
              title: {
                label: "알림 제목",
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
              content: {
                label: "알림 내용",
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
              status: {
                label: "알림 유형",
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

        <DataTable<NotificationManageDataType>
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

        <ConfirmModal
          open={isDeleteConfirmOpen}
          onClickConfirm={handleDeleteUsers}
          title={"선택한 사용자를 삭제하시겠습니까?"}
          onClose={() => setIsDeleteConfirmOpen(false)}
        />

        <NotificationModal
          open={isAddNotificationModalOpen}
          onClose={() => {
            setIsAddNotificationModalOpen(false);
          }}
        />
      </div>
    </div>
  );
};

export default NotificationManagePage;
