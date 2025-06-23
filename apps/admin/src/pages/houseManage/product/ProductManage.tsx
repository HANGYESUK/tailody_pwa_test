import React, { FormEvent, useState } from "react";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import {
  Badge,
  Button,
  Option,
  TableHeader,
  Text,
} from "../../../../../../packages/ui/src";
import DataTable, { Column } from "@/components/common/DataTable.tsx";
import useDataTableState from "@/hook/useDataTableState.ts";
import products, {
  ProductManageDataType,
} from "@/constants/PRODUCT_MANAGE_MOCK.ts";
import ImageCard from "@/components/common/ImageCard.tsx";
import { Table } from "lucide-react";

const ProductManage = () => {
  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState({
    displayName: "",
    size: "",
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
  } = useDataTableState<ProductManageDataType>({
    page: page,
    onClickNextPage: () => setPage((prev) => prev + 1),
    onClickPrevPage: () => setPage((prev) => prev - 1),
    onClickPageNum: (newPage) => setPage(newPage),
    isLoading: isTestLoading,
    tableData: products,
  });

  const sizeOptions: Option[] = [
    {
      label: "MD",
      value: "MD",
    },
    {
      label: "LG",
      value: "LG",
    },
  ];

  // 컬럼 정의
  const columns: Column<ProductManageDataType>[] = [
    {
      key: "info",
      title: "제품 기본정보",
      render: (product) => (
        <div className={"flex items-center gap-2"}>
          <div>
            <ImageCard image={product.info.image} />
          </div>
          <Text variant={"label"} className={"text-sm font-semibold"}>
            {product.info.displayName}
          </Text>
        </div>
      ),
    },
    {
      key: "productId",
      title: "제품 모델 아이디",
    },
    {
      key: "size",
      title: "사이즈 종류",
    },
    {
      key: "createAt",
      title: "출시일",
    },
    {
      key: "activeState",
      title: "상태",
      align: "center",
      render: (user) => (
        <Badge status={user.activeState ? "success" : "error"}>
          {user.activeState ? "판매중" : "판매중단"}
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
      displayName: "",
      size: "",
    });
  };

  return (
    <div>
      <FunctionLayout title="제품 관리" description={`총 ${products.length}개`}>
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
            제품 등록
          </Button>
        </div>
      </FunctionLayout>
      {isSearchQueryOpen && (
        <SearchLayout
          searchQueryProps={{
            displayName: {
              label: "제품명",
              type: "input",
              config: {
                value: searchQuery.displayName,
                onChange: (e) =>
                  setSearchQuery((prev) => {
                    return {
                      ...prev,
                      name: e.target.value,
                    };
                  }),
              },
            },
            size: {
              label: "사이즈",
              type: "select",
              config: {
                value: searchQuery.size,
                onValueChange: (option) => {
                  setSearchQuery((prev) => {
                    return {
                      ...prev,
                      role: option,
                    };
                  });
                },
                options: sizeOptions,
              },
            },
          }}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />
      )}

      <DataTable<ProductManageDataType>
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

export default ProductManage;
