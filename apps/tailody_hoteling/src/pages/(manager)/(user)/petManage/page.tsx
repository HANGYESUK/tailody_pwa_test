import React, { useMemo, useState } from "react";
import { Badge, Button, CustomTabs, Legend, Text } from "@repo/ui";
import useDataTableState from "@/hook/useDataTableState.ts";
import DataTable, { Column } from "@/components/common/table/DataTable.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import { useForm } from "react-hook-form";
import { mockPets } from "@/pages/(manager)/(user)/petManage/mockData";
import {
  ACTIVE_ENUM,
  FilterState,
  Pet,
} from "@/pages/(manager)/(user)/petManage/type";
import CardViewItem from "@/pages/(manager)/(user)/petManage/components/CardViewItem.tsx";
import { formatDate } from "@/pages/(manager)/(user)/petManage/utils/formatDate.ts";
import { statusDisplay } from "@/pages/(manager)/(user)/petManage/utils/ststusDisplay.ts";
import { activeDisplay } from "@/pages/(manager)/(user)/petManage/utils/activeDisplay.ts";
import PetDetailModal from "@/pages/(manager)/(user)/petManage/components/modal/detailModal/PetDetailModal.tsx";

const PetManagementPage = () => {
  const [viewType, setViewType] = useState<"list" | "card">("card");
  const [filters, setFilters] = useState<FilterState>({
    search: "",
    species: "",
    status: "",
  });

  const [active, setActive] = useState<ACTIVE_ENUM>(ACTIVE_ENUM.ALL);

  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(0); // 0부터 시작
  const itemsPerPage = 20;

  // 필터링 로직
  const filteredPets = useMemo(() => {
    return mockPets.filter((pet) => {
      const matchesSearch =
        !filters.search ||
        pet.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        pet.ownerName?.toLowerCase().includes(filters.search.toLowerCase()) ||
        pet.ownerPhone?.includes(filters.search);

      const matchesSpecies =
        !filters.species || pet.species === filters.species;
      const matchesStatus = !filters.status || pet.status === filters.status;
      const matchesActive = active === ACTIVE_ENUM.ALL || active === pet.active;

      return matchesSearch && matchesSpecies && matchesStatus && matchesActive;
    });
  }, [filters, active]);

  const getActiveBadgeStatus = (active: ACTIVE_ENUM) => {
    switch (active) {
      case ACTIVE_ENUM.USAGE:
        return "이용중";
      case ACTIVE_ENUM.NOT_USAGE:
        return "이용안함";
    }
  };

  const {
    handleSubmit,
    register,
    setValue,
    watch,
    reset,
    formState: { errors, isDirty },
  } = useForm<Pet>({
    mode: "onSubmit",
  });

  // 검색 함수
  const onSearchSubmit = (data: Pet) => {
    console.log("onSearchSubmit", data);
  };

  // 검색창 초기화
  const handleReset = () => {
    reset();
  };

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
    getRowId,
    isDatTableLoading,
  } = useDataTableState<Pet>({
    page: currentPage,
    size: itemsPerPage,
    isLoading: false,
    tableData: filteredPets,
  });

  const columns: Column<Pet>[] = [
    {
      key: "name",
      title: "이름",
      render: (pet) => (
        <Text bold className=" text-gray-900">
          {pet.name}
        </Text>
      ),
    },
    {
      key: "breed",
      title: "품종",
      render: (pet) => (
        <div className="text-sm font-medium text-gray-900">
          {pet.breed || "-"}
        </div>
      ),
    },
    {
      key: "registrationDate",
      title: "생년월일",
      align: "left",
      render: (pet) => (
        <div className="text-sm font-medium text-gray-900">
          {pet.registrationDate}
        </div>
      ),
    },
    {
      key: "weight",
      title: "몸무게",
      align: "center",
      render: (pet) => (
        <div className="text-sm font-medium text-gray-900">{pet.weight}</div>
      ),
    },
    {
      key: "sex",
      title: "성별",
      align: "center",
      render: (pet) => (
        <Text size={"xs"}>
          {pet.sex === "M" ? "남아(중성완료)" : "여아(중성완료)"}
        </Text>
      ),
    },
    {
      key: "active",
      title: "이용상태",
      align: "center",
      render: (pet) => {
        return (
          <Badge
            className={`${
              pet.active === ACTIVE_ENUM.USAGE
                ? "bg-success-50 text-success-600"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {activeDisplay(pet.active)}
          </Badge>
        );
      },
    },
    {
      key: "status",
      title: "활동정보",
      align: "center",
      render: (pet) => {
        return (
          <div>
            {!!pet.status ? <Badge>{statusDisplay(pet.status)}</Badge> : "-"}
          </div>
        );
      },
    },
    {
      key: "ownerName",
      title: "보호자 이름",
      render: (pet) => (
        <div className="text-sm font-medium text-gray-900">{pet.ownerName}</div>
      ),
    },
    {
      key: "ownerPhone",
      title: "보호자 연락번호",
      render: (pet) => (
        <div className="text-sm font-medium text-gray-900">
          {pet.ownerPhone}
        </div>
      ),
    },
    {
      key: "lastSeen",
      title: "최근 확인일",
      render: (pet) => (
        <div className="text-sm font-medium text-gray-900">
          {pet.lastSeen ? formatDate(pet.lastSeen) : "-"}
        </div>
      ),
    },
    {
      key: "actions",
      title: "액션",
      align: "center",
      render: (pet) => (
        <Button
          variant="ghost"
          size="sm"
          className="text-blue-500 font-medium"
          onClick={(e) => {
            e.stopPropagation();
            openDetailModal(pet);
          }}
        >
          상세보기
        </Button>
      ),
    },
  ];

  const handleResetFilters = () => {
    setFilters({
      search: "",
      species: "",
      status: "",
    });
    setActive(ACTIVE_ENUM.ALL);
    setCurrentPage(0);
  };

  const openDetailModal = (pet: Pet) => {
    setSelectedPet(pet);
    setIsDetailModalOpen(true);
  };

  // 페이지네이션 핸들러들
  const handleNextPageClick = () => {
    const totalPages = Math.ceil(filteredPets.length / itemsPerPage);
    if (currentPage < totalPages - 1) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrevPageClick = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handlePageChangeClick = (page: number) => {
    setCurrentPage(page);
  };

  const viewItems = [
    { value: "list", label: "리스트" },
    { value: "card", label: "카드" },
  ];

  const usageItems = [
    { value: ACTIVE_ENUM.ALL, label: "전체" },
    { value: ACTIVE_ENUM.USAGE, label: "이용중" },
    { value: ACTIVE_ENUM.NOT_USAGE, label: "이용안함" },
  ];

  return (
    <div className={"min-h-screen"}>
      {/* 헤더 섹션 */}
      <FunctionLayout
        title="반려동물 목록"
        description={`총 ${filteredPets.length}마리`}
      >
        <div className={"flex gap-2"}>
          <Button
            variant={"ghost"}
            className={"px-4 py-2 rounded-md bg-white"}
            size={"sm"}
            onClick={() => setIsSearchOpen((prev) => !prev)}
          >
            검색
          </Button>
        </div>
      </FunctionLayout>

      {/* 검색 필터 섹션 */}
      {isSearchOpen && (
        <SearchLayout
          searchQueryProps={{
            petName: {
              label: "반려동물 이름",
              type: "input",
              config: {
                ...register("name"),
              },
            },
            userPhone: {
              label: "보호자 전화번호",
              type: "input",
              config: {
                ...register("ownerPhone"),
              },
            },
          }}
          onSubmit={handleSubmit(onSearchSubmit)}
          onReset={handleReset}
        />
      )}

      {/* 뷰 타입 및 상태 탭 */}
      <div className="flex items-center justify-start gap-4 mb-6">
        <div>
          <CustomTabs
            items={viewItems}
            activeTab={viewType}
            onChange={(tab) => setViewType(tab as "list" | "card")}
            variant="default"
            size="lg"
          />
        </div>
        <div className="flex items-center gap-4">
          <Text variant="label" className={"text-gray-600"}>
            이용상태
          </Text>
          <div className={"flex items-center justify-between gap-2"}>
            {usageItems.map((item) => {
              return (
                <Badge
                  className={`cursor-pointer text-md font-semibold px-2 py-1 ${
                    item.value === active
                      ? "bg-blue-500 text-white"
                      : "bg-neutral-100 text-neutral-300"
                  }`}
                  onClick={() => setActive(item.value)}
                >
                  {item.label}
                </Badge>
              );
            })}
          </div>
          <Legend
            items={[
              { key: "usage", label: "이용중", colorClass: "bg-success-500" },
              {
                key: "notUsage",
                label: "이용안함",
                colorClass: "bg-neutral-300",
              },
            ]}
            direction="horizontal"
            gap="md"
          />
        </div>
      </div>

      {/* 데이터 테이블/카드 뷰 */}
      {viewType === "list" ? (
        <DataTable<Pet>
          data={paginatedData}
          columns={columns}
          isLoading={isDatTableLoading}
          pageList={pageList}
          currentPage={currentPage}
          handleNextPage={handleNextPageClick}
          handlePrevPage={handlePrevPageClick}
          handlePageChange={handlePageChangeClick}
          selectable={false}
          getRowId={getRowId}
          // onRowClick={openDetailModal}
        />
      ) : (
        /* 카드 뷰 - CardViewItem 컴포넌트 사용 */
        <div className="flex justify-start flex-wrap gap-4">
          {paginatedData.map((pet) => (
            <CardViewItem
              key={pet.id}
              pet={pet}
              onDetailClick={openDetailModal}
            />
          ))}
        </div>
      )}

      {/* 상세 모달 */}
      {!!selectedPet && (
        <PetDetailModal
          open={!!selectedPet}
          onOpenChange={() => setSelectedPet(null)}
          pet={selectedPet}
        />
      )}
    </div>
  );
};

export default PetManagementPage;
