// src/components/index.tsx (수정된 메인 페이지)
import { useTimeline } from "@/hook/useTimeline.ts";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Badge, Button, CustomTabs, Legend, Text } from "@repo/ui";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getAdminUseGroupRequest } from "@repo/api";
import { REQUEST_SEARCH_FORM_TYPE } from "@/pages/(manager)/(user)/requestManage/page.tsx";
import { useAllGroups } from "@/hook/useAllGroups.ts";
import { useForm } from "react-hook-form";
import ScheduleMonthCalendar from "@/pages/(manager)/(user)/scheduleManage/components/ScheduleMonthCalendar.tsx";
import ScheduleModal from "@/pages/(manager)/(user)/scheduleManage/components/modal/ScheduleModal.tsx";
import ScheduleWeekCalendar from "@/pages/(manager)/(user)/scheduleManage/components/ScheduleWeekCalendar.tsx";
import {
  SCHEDULE_STATUS_ENUM,
  SCHEDULE_VIEW_TYPE_ENUM,
  ScheduleData,
  ScheduleEvent,
} from "@/pages/(manager)/(user)/scheduleManage/types.ts";
import ScheduleDetailModal from "@/pages/(manager)/(user)/scheduleManage/components/modal/ScheduleDetailModal.tsx";
import { Pet } from "@/pages/(manager)/(user)/petManage/type";

export interface ManagerScheduleManagePageProps {}

const ManagerScheduleManagePage = () => {
  const { selectedGroup } = useAllGroups();
  const [page, setPage] = useState(0);
  const [size] = useState(10);

  const [addModalShow, setAddModalShow] = useState<boolean>(false);
  const [detailModalShow, setDetailModalShow] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSchedule, setSelectedSchedule] = useState<ScheduleData>();

  const [viewType, setViewType] = useState<SCHEDULE_VIEW_TYPE_ENUM>(
    SCHEDULE_VIEW_TYPE_ENUM.MONTH,
  );

  const [selectOptions, setSelectOptions] = useState<SCHEDULE_STATUS_ENUM[]>([
    SCHEDULE_STATUS_ENUM.WAITING,
    SCHEDULE_STATUS_ENUM.CONFIRMED,
    SCHEDULE_STATUS_ENUM.CANCELED,
    SCHEDULE_STATUS_ENUM.ISUED,
    SCHEDULE_STATUS_ENUM.COMPLETED,
  ]);

  // react-hook-form 설정
  const { handleSubmit, register, reset } = useForm<REQUEST_SEARCH_FORM_TYPE>({
    mode: "onSubmit",
  });

  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState<REQUEST_SEARCH_FORM_TYPE>({});

  // 검색 바
  const [isSearchQueryOpen, setIsSearchQueryOpen] = useState(false);

  const {
    data: useGroupRequestList,
    refetch: useGroupRequestRefetch,
    isLoading: isUseGroupRequestLoading,
  } = useQuery({
    queryKey: [
      "getUserListByGroupId",
      selectedGroup?.id,
      searchQuery,
      page,
      size,
    ],
    queryFn: () =>
      getAdminUseGroupRequest({
        pathParams: {
          groupId: selectedGroup?.id || -1,
        },
        queryParams: {
          page,
          size,
          ...searchQuery,
        },
      }),
    enabled: selectedGroup?.id !== undefined,
  });

  // 검색 제출 핸들러
  const onSearchSubmit = (data: REQUEST_SEARCH_FORM_TYPE) => {
    setSearchQuery(data);
    setPage(0);
  };

  // 검색 초기화 핸들러
  const handleReset = () => {
    reset({
      startDate: null,
      endDate: null,
      name: null,
      status: null,
      phoneNumber: null,
    });
    setSearchQuery({
      startDate: null,
      endDate: null,
      name: null,
      status: null,
      phoneNumber: null,
    });
    setPage(0);
  };

  // 날짜 클릭 시 주별보기로 전환
  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    setViewType(SCHEDULE_VIEW_TYPE_ENUM.WEEK);
  };

  const viewItems = [
    { value: SCHEDULE_VIEW_TYPE_ENUM.MONTH, label: "월별 보기" },
    { value: SCHEDULE_VIEW_TYPE_ENUM.WEEK, label: "주별 보기" },
  ];

  const usageItems = [
    { value: SCHEDULE_STATUS_ENUM.WAITING, label: "예약대기" },
    { value: SCHEDULE_STATUS_ENUM.CONFIRMED, label: "예약확정" },
    { value: SCHEDULE_STATUS_ENUM.CANCELED, label: "예약취소" },
    { value: SCHEDULE_STATUS_ENUM.ISUED, label: "이용중" },
    { value: SCHEDULE_STATUS_ENUM.COMPLETED, label: "이용완료" },
  ];

  // 전체 선택/해제 핸들러
  const handleSelectAll = () => {
    if (selectOptions.length === usageItems.length) {
      // 모든 항목이 선택된 상태면 전체 해제
      setSelectOptions([]);
    } else {
      // 일부만 선택된 상태면 전체 선택
      setSelectOptions(usageItems.map((item) => item.value));
    }
  };

  // 개별 상태 토글 핸들러
  const handleStatusToggle = (status: SCHEDULE_STATUS_ENUM) => {
    setSelectOptions((prev) => {
      if (prev.includes(status)) {
        // 이미 선택된 경우 배열에서 제거
        return prev.filter((item) => item !== status);
      } else {
        // 선택되지 않은 경우 배열에 포함
        return [...prev, status];
      }
    });
  };

  const {
    groups,
    items,
    visibleTimeStart,
    visibleTimeEnd,
    viewLevel,
    changeViewLevel,
    ticksConfig,
  } = useTimeline();

  return (
    <div>
      <FunctionLayout
        title="스케줄 목록"
        description={`총 ${useGroupRequestList?.data?.totalElements || 0}개`}
      >
        <div className="flex gap-2">
          <Button
            variant="ghost"
            className="px-4 py-2 rounded-md bg-white"
            size="sm"
            onClick={() => setIsSearchQueryOpen((prev) => !prev)}
            aria-label="검색 폼 토글"
          >
            검색
          </Button>
          <Button
            className="px-4 py-2 rounded-md"
            size="sm"
            onClick={() => setAddModalShow(true)}
            aria-label="새 일정 추가"
          >
            일정 추가
          </Button>
        </div>
      </FunctionLayout>

      {isSearchQueryOpen && (
        <SearchLayout
          searchQueryProps={{
            phone: {
              label: "사용자 이름",
              type: "input",
              config: {
                ...register("name"),
                "aria-label": "사용자 이름 검색",
              },
            },
            name: {
              label: "반려동물 이름",
              type: "input",
              config: {
                ...register("phoneNumber"),
                "aria-label": "반려동물 이름 검색",
              },
            },
          }}
          onSubmit={handleSubmit(onSearchSubmit)}
          onReset={handleReset}
        />
      )}

      {/* 뷰 타입 및 상태 탭 */}
      <div className="flex items-center justify-start gap-4">
        <div>
          <CustomTabs
            items={viewItems}
            activeTab={viewType}
            onChange={(tab) => setViewType(tab as SCHEDULE_VIEW_TYPE_ENUM)}
            variant="default"
            size="lg"
          />
        </div>
        <div className="flex items-center gap-4">
          <Text variant="label" className="text-gray-600">
            이용상태
          </Text>
          <div className="flex items-center justify-between gap-2">
            {/* 전체 선택/해제 버튼 */}
            <Badge
              className={`cursor-pointer text-md font-semibold px-2 py-1 transition-colors ${
                selectOptions.length === usageItems.length
                  ? "bg-blue-500 text-white"
                  : selectOptions.length > 0
                    ? "bg-blue-300 text-white"
                    : "bg-neutral-100 text-neutral-300 hover:bg-neutral-200"
              }`}
              onClick={handleSelectAll}
              role="button"
              aria-label={`전체 상태 ${selectOptions.length === usageItems.length ? "해제" : "선택"}`}
              aria-pressed={selectOptions.length === usageItems.length}
            >
              전체 ({selectOptions.length}/{usageItems.length})
            </Badge>

            {/* 개별 상태 필터 */}
            {usageItems.map((item) => (
              <Badge
                key={item.value}
                className={`cursor-pointer text-md font-semibold px-2 py-1 transition-colors ${
                  selectOptions.includes(item.value)
                    ? "bg-blue-500 text-white"
                    : "bg-neutral-100 text-neutral-300 hover:bg-neutral-200"
                }`}
                onClick={() => handleStatusToggle(item.value)}
                role="button"
                aria-label={`${item.label} 상태 ${selectOptions.includes(item.value) ? "해제" : "선택"}`}
                aria-pressed={selectOptions.includes(item.value)}
              >
                {item.label}
              </Badge>
            ))}
          </div>
          <Legend
            items={[
              {
                key: SCHEDULE_STATUS_ENUM.WAITING,
                label: "예약대기",
                colorClass: "bg-neutral-400",
              },
              {
                key: SCHEDULE_STATUS_ENUM.CONFIRMED,
                label: "예약확정",
                colorClass: "bg-primary",
              },
              {
                key: SCHEDULE_STATUS_ENUM.CANCELED,
                label: "예약취소",
                colorClass: "bg-danger-500",
              },
              {
                key: SCHEDULE_STATUS_ENUM.ISUED,
                label: "이용중",
                colorClass: "bg-success-500",
              },
              {
                key: SCHEDULE_STATUS_ENUM.COMPLETED,
                label: "이용완료",
                colorClass: "bg-success-700",
              },
            ]}
            direction="horizontal"
            gap="md"
          />
        </div>
      </div>

      {addModalShow && (
        <ScheduleModal
          isOpen={addModalShow}
          onClose={() => setAddModalShow(false)}
          onSave={() => setAddModalShow(false)}
        />
      )}

      {detailModalShow && (
        <ScheduleDetailModal
          isOpen={detailModalShow}
          onClose={() => setDetailModalShow(false)}
          onSave={() => setDetailModalShow(false)}
          initialData={selectedSchedule}
        />
      )}

      {/* 뷰에 따른 캘린더 렌더링 */}
      {viewType === SCHEDULE_VIEW_TYPE_ENUM.MONTH ? (
        <ScheduleMonthCalendar
          onDateClick={handleDateClick}
          selectedStatuses={selectOptions}
        />
      ) : (
        <ScheduleWeekCalendar
          selectedDate={selectedDate}
          selectedStatuses={selectOptions}
          onViewChange={(viewType) =>
            setViewType(viewType as SCHEDULE_VIEW_TYPE_ENUM)
          }
          onClickItem={(item) => {
            setSelectedSchedule(item);
            setDetailModalShow(true);
          }}
        />
      )}
    </div>
  );
};

export default ManagerScheduleManagePage;
