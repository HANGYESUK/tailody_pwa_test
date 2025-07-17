import { Button } from "@repo/ui";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { getHouseUsagesHistory, GetHouseUsagesHistoryContent } from "@repo/api";
import { useGroups } from "@/hook/useGroups.ts";
import useDataTableState from "@/hook/useDataTableState.ts";
import DataTable, { Column } from "@/components/common/DataTable.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import formatDateTime from "@/utils/formatDateTime.ts";

// 검색 폼 타입 정의
interface SearchFormData {
  managerName?: string | null;
  houseSirialNumber?: string | null;
}

export interface UsageHistoryTabProps {
  userId: string;
}

const UsageHistoryTab = ({ userId }: UsageHistoryTabProps) => {
  const [page, setPage] = useState(0);
  const [isSearchQueryOpen, setIsSearchQueryOpen] = useState(false);

  const { selectedGroup } = useGroups();

  const {
    register,
    watch,
    reset,
    formState: { isDirty },
    handleSubmit,
  } = useForm<SearchFormData>({
    defaultValues: {
      houseSirialNumber: null,
      managerName: null,
    },
    mode: "onChange",
  });

  const [searchQuery, setSearchQuery] = useState<SearchFormData>({
    houseSirialNumber: "",
    managerName: "",
  });

  // 폼 값 감시
  const searchFormData = watch();

  const {
    data: houseUsageHistroy,
    isLoading: ishouseUsageHistroyLoading,
    refetch,
  } = useQuery({
    queryKey: [
      "getHouseUsagesHistory",
      selectedGroup,
      userId,
      searchQuery,
      page,
    ],
    queryFn: () =>
      getHouseUsagesHistory({
        pathParams: { groupId: selectedGroup?.id || -1 },
        queryParams: {
          page: page,
          size: 10,
          userId: userId,
          houseId: searchFormData.houseSirialNumber,
          managerName: searchFormData.managerName,
        },
      }),
    enabled: selectedGroup?.id !== undefined || !userId,
  });

  const {
    paginatedData,
    pageList,
    selectedItems,
    isAllSelected,
    handleNextPage,
    handlePrevPage,
    handlePageChange,
    getRowId,
    isDatTableLoading,
  } = useDataTableState<GetHouseUsagesHistoryContent>({
    page: page,
    isLoading: ishouseUsageHistroyLoading,
    tableData: houseUsageHistroy?.data?.content || [],
  });

  const calculateUsageTime = (
    checkInTime: string,
    checkOutTime: string,
  ): string => {
    try {
      const checkinDate = new Date(checkInTime);
      const checkoutDate = new Date(checkOutTime);

      if (isNaN(checkinDate.getTime()) || isNaN(checkoutDate.getTime())) {
        throw new Error("Invalid date format");
      }

      if (checkoutDate.getTime() < checkinDate.getTime()) {
        return "0분";
      }

      const diffMs = checkoutDate.getTime() - checkinDate.getTime();

      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const diffHours = Math.floor(
        (diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

      const parts: string[] = [];

      if (diffDays > 0) {
        parts.push(`${diffDays}일`);
      }

      if (diffHours > 0) {
        parts.push(`${diffHours}시간`);
      }

      if (diffMinutes > 0) {
        parts.push(`${diffMinutes}분`);
      }

      if (parts.length === 0) {
        return "1분 미만";
      }

      return parts.join(" ");
    } catch (error) {
      console.error("Usage time calculation error:", error);
      return "계산 오류";
    }
  };

  // 컬럼 정의
  const columns: Column<GetHouseUsagesHistoryContent>[] = [
    {
      key: "userName",
      title: "사용 하우스",
      render: (usageHistory) => (
        <div className="text-sm font-medium text-gray-900">
          {usageHistory.user.name}
        </div>
      ),
    },
    {
      key: "checkInAt",
      title: "입실 시간",
      align: "left",
      render: (usageHistory) => (
        <div className="text-sm font-medium text-gray-900">
          {formatDateTime(usageHistory.checkInTime)}
        </div>
      ),
    },
    {
      key: "checkOutAt",
      title: "퇴실 시간",
      align: "left",
      render: (usageHistory) => (
        <div className="text-sm font-medium text-gray-900">
          {formatDateTime(usageHistory.checkOutTime)}
        </div>
      ),
    },
    {
      key: "useTime",
      title: "이용 시간",
      align: "left",
      render: (usageHistory) => {
        const checkInTime = formatDateTime(usageHistory.checkInTime);
        const checkoutTime = formatDateTime(usageHistory.checkOutTime);
        return (
          <div className="text-sm font-medium text-gray-900">
            {calculateUsageTime(checkInTime, checkoutTime)}
          </div>
        );
      },
    },
    {
      key: "manager",
      title: "담당자",
      align: "left",
      render: (usageHistory) => (
        <div className="text-sm font-medium text-gray-900">
          {usageHistory.manager.name}
        </div>
      ),
    },
    {
      key: "note",
      title: "비고",
      align: "left",
      render: (usageHistory) => (
        <div className="text-sm font-medium text-gray-900">
          {usageHistory.note || "-"}
        </div>
      ),
    },
  ];

  // 검색 초기화 핸들러
  const handleReset = (e?: React.MouseEvent | React.FormEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    reset({
      managerName: null,
      houseSirialNumber: null,
    });

    setPage(0);

    setSearchQuery({
      managerName: null,
      houseSirialNumber: null,
    });
  };

  // 검색 제출 핸들러
  const onSearchSubmit = (data: SearchFormData) => {
    setSearchQuery(data); // 검색 조건 적용
    setPage(0); // 검색 시 첫 페이지로 리셋
  };

  useEffect(() => {
    if (selectedGroup?.id !== undefined) {
      refetch();
    }
  }, [page, selectedGroup?.id, refetch]);

  return (
    <div className="w-full">
      <div className="flex justify-between items-center">
        <FunctionLayout
          title="이용기록"
          description={`총 ${houseUsageHistroy?.data?.totalElements || 0}개`}
        >
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="px-4 py-2 rounded-md bg-white"
              size="sm"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsSearchQueryOpen((prev) => !prev);
              }}
            >
              검색필터
            </Button>

            {/* 검색 조건이 있을 때 초기화 버튼 표시 */}
            {isDirty && (
              <Button
                variant="ghost"
                className="px-4 py-2 rounded-md"
                size="sm"
                onClick={handleReset}
              >
                검색 초기화
              </Button>
            )}
          </div>
        </FunctionLayout>
      </div>

      {isSearchQueryOpen && (
        <SearchLayout
          searchQueryProps={{
            managerName: {
              label: "담당자",
              type: "input",
              config: {
                ...register("managerName"),
                placeholder: "담당자명을 입력하세요",
              },
            },
            houseSirialNumber: {
              label: "사용자명",
              type: "input",
              config: {
                ...register("houseSirialNumber"),
                placeholder: "사용자명을 입력하세요",
              },
            },
          }}
          onSubmit={handleSubmit(onSearchSubmit)}
          onReset={handleReset}
        />
      )}

      <DataTable<GetHouseUsagesHistoryContent>
        data={paginatedData}
        columns={columns}
        isLoading={isDatTableLoading}
        pageList={pageList}
        currentPage={page}
        handleNextPage={handleNextPage}
        handlePrevPage={handlePrevPage}
        handlePageChange={handlePageChange}
        selectable={false}
        selectedItems={selectedItems}
        isAllSelected={isAllSelected}
        getRowId={getRowId}
      />
    </div>
  );
};

export default UsageHistoryTab;
