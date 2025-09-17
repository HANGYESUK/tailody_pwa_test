import { Button, DateInput } from "@repo/ui";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import DataTable, { Column } from "@/components/common/table/DataTable.tsx";
import useDataTableState from "@/hook/useDataTableState.ts";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import { useAllGroups } from "@/hook/useAllGroups.ts";
import { useQuery } from "@tanstack/react-query";
import { GetHouseUsagesHistoryContent, getHouseUsagesHistory } from "@repo/api";

// 검색 폼 타입 정의
interface SearchFormData {
  userName: string;
  managerName: string;
}

export interface UsageHistoryTabProps {
  houseId: number;
}

const UsageHistoryTab = ({ houseId }: UsageHistoryTabProps) => {
  const [page, setPage] = useState(0);
  const [isSearchQueryOpen, setIsSearchQueryOpen] = useState(false);

  const { selectedGroup } = useAllGroups();

  // react-hook-form 설정
  const {
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { isDirty },
  } = useForm<SearchFormData>({
    defaultValues: {
      userName: "",
      managerName: "",
    },
    mode: "onSubmit",
  });

  const [searchQuery, setSearchQuery] = useState<SearchFormData>({
    userName: "",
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
      houseId,
      searchQuery,
      page,
    ],
    queryFn: () =>
      getHouseUsagesHistory({
        pathParams: { groupId: selectedGroup?.id || -1 },
        queryParams: {
          page: page,
          size: 10,
          userName: searchFormData.userName,
          houseId: houseId,
          managerName: searchFormData.managerName || "",
        },
      }),
    enabled: selectedGroup?.id !== undefined || !houseId,
  });

  // 검색 제출 핸들러
  const onSearchSubmit = (data: SearchFormData) => {
    setSearchQuery(data); // 검색 조건 적용
    setPage(0); // 검색 시 첫 페이지로 리셋
  };

  // 검색 초기화 핸들러
  const handleReset = (e?: React.MouseEvent | React.FormEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    reset({
      userName: "",
      managerName: "",
    });

    setPage(0);

    setSearchQuery({
      userName: "",
      managerName: "",
    });
  };

  useEffect(() => {
    if (selectedGroup?.id !== undefined) {
      refetch();
    }
  }, [page, selectedGroup?.id, refetch]);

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

  const convertStringToDate = (isoString: string): string => {
    try {
      const utcString = isoString.endsWith("Z") ? isoString : isoString + "Z";
      const date = new Date(utcString);

      if (isNaN(date.getTime())) {
        throw new Error("Invalid date string");
      }

      const kstDate = new Date(date.getTime() + 9 * 60 * 60 * 1000);

      const year = kstDate.getUTCFullYear();
      const month = String(kstDate.getUTCMonth() + 1).padStart(2, "0");
      const day = String(kstDate.getUTCDate()).padStart(2, "0");
      const hours = String(kstDate.getUTCHours()).padStart(2, "0");
      const minutes = String(kstDate.getUTCMinutes()).padStart(2, "0");

      return `${year}-${month}-${day} ${hours}:${minutes}`;
    } catch (error) {
      console.error("Date formatting error:", error);
      return "Invalid Date";
    }
  };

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
      key: "checkInAt",
      title: "등원일시",
      align: "left",
      render: (usageHistory) => (
        <div className="text-sm font-medium text-gray-900">
          {convertStringToDate(usageHistory.checkInTime)}
        </div>
      ),
    },
    {
      key: "checkOutAt",
      title: "하원일시",
      align: "left",
      render: (usageHistory) => (
        <div className="text-sm font-medium text-gray-900">
          {convertStringToDate(usageHistory.checkOutTime)}
        </div>
      ),
    },
    {
      key: "useTime",
      title: "이용 시간",
      align: "left",
      render: (usageHistory) => {
        const checkInTime = convertStringToDate(usageHistory.checkInTime);
        const checkoutTime = convertStringToDate(usageHistory.checkOutTime);
        return (
          <div className="text-sm font-medium text-gray-900">
            {calculateUsageTime(checkInTime, checkoutTime)}
          </div>
        );
      },
    },
    {
      key: "manager",
      title: "담당자 이름",
      align: "left",
      render: (usageHistory) => (
        <div className="text-sm font-medium text-gray-900">
          {usageHistory.manager.name}
        </div>
      ),
    },
    {
      key: "note",
      title: "요구사항",
      align: "left",
      render: (usageHistory) => (
        <div className="text-sm font-medium text-gray-900">
          {usageHistory.note || "-"}
        </div>
      ),
    },
    {
      key: "note",
      title: "보관물품",
      align: "left",
      render: (usageHistory) => (
        <div className="text-sm font-medium text-gray-900">
          {usageHistory.note || "-"}
        </div>
      ),
    },
  ];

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
            usagesRate: {
              label: "이용 기간",
              render: () => {
                return (
                  <div className={"flex items-center gap-2 w-full"}>
                    <DateInput
                      placeholder="날짜를 선택해 주세요"
                      onSelectDate={(date) =>
                        setValue("userName", date?.toString() || "")
                      }
                      initialValue={new Date()}
                    />
                    <div>~</div>
                    <DateInput
                      placeholder="날짜를 선택해 주세요"
                      onSelectDate={(date) =>
                        setValue("userName", date?.toString() || "")
                      }
                      initialValue={new Date()}
                    />
                  </div>
                );
              },
              config: {
                value: searchFormData.userName,
                onChange: (e) => setValue("userName", e.target.value),
                placeholder: "사용자명을 입력하세요",
              },
            },
            manager: {
              label: "담당자",
              type: "input",
              config: {
                value: searchFormData.managerName,
                onChange: (e) => setValue("managerName", e.target.value),
                placeholder: "담당자명을 입력하세요",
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
