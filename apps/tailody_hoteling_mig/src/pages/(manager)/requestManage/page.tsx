import React, { useEffect, useMemo, useState } from "react";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Button, Text, toastMessage } from "@repo/ui";
import DataTable, { Column } from "@/components/common/DataTable.tsx";
import useDataTableState from "@/hook/useDataTableState.ts";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getAdminUseGroupRequest,
  GetAdminUseGroupRequestContent,
  putAdminUseGroupRequest,
  USAGES_REQUEST_STATUS_ENUM,
} from "@repo/api";
import { useAllGroups } from "@/hook/useAllGroups.ts";
import { useForm } from "react-hook-form";
import displayDateTime from "@/utils/displayDateTime.ts";
import RequestConfirmModal, {
  REQUEST_FORM_TYPE,
} from "@/pages/(manager)/requestManage/modal/RequestConfirmModal.tsx";

export interface REQUEST_SEARCH_FORM_TYPE {
  startDate?: string | null;
  endDate?: string | null;
  requesterId?: number | null;
  status?: USAGES_REQUEST_STATUS_ENUM | null;
  petId?: string | null;
}
const ManagerRequestManagePage = () => {
  const { selectedGroup } = useAllGroups();
  const [page, setPage] = useState(0);
  const [size] = useState(10); // 페이지 크기 설정

  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState<REQUEST_SEARCH_FORM_TYPE>({});

  // react-hook-form 설정
  const { handleSubmit, register, reset } = useForm<REQUEST_SEARCH_FORM_TYPE>({
    mode: "onSubmit",
    defaultValues: {
      status: USAGES_REQUEST_STATUS_ENUM.PENDING,
    },
  });

  // 검색 바
  const [isSearchQueryOpen, setIsSearchQueryOpen] = useState(false);

  // 입/퇴실 모달
  const [isApproveModal, setIsApproveModal] = useState(false);
  const [isRejectModal, setIsRejectModal] = useState(false);
  const [selectReq, setSelectReq] = useState<REQUEST_FORM_TYPE>();
  const [rejectReason, setRejectReason] = useState<string>("");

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

  // 안전한 데이터 처리
  const safeUserData = useGroupRequestList?.data?.content || [];
  const totalPages = useGroupRequestList?.data?.totalPages || 0;

  const { paginatedData, handleResetSelected, getRowId, isDatTableLoading } =
    useDataTableState<GetAdminUseGroupRequestContent & { id: string | number }>(
      {
        isLoading: isUseGroupRequestLoading,
        tableData: safeUserData.map((row) => ({
          ...row,
        })),
        usePagination: false, // 서버 사이드 페이지네이션 사용 시 false
      },
    );

  // 페이지네이션 로직을 별도로 처리
  const pageList = useMemo(() => {
    if (totalPages === 0) return [];

    const pages: number[] = [];
    let startPage = Math.max(1, page - 1); // page는 0-based, display는 1-based
    const endPage = Math.min(totalPages, startPage + 4);

    // 5개 페이지가 노출되도록 조정
    if (endPage - startPage < 4 && startPage > 1) {
      startPage = Math.max(1, endPage - 4);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  }, [page, totalPages]);

  const handleNextPage = () => {
    if (page < totalPages - 1) {
      setPage((prev) => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 0) {
      setPage((prev) => prev - 1);
    }
  };

  const handlePageChange = (newPage: number) => {
    // DataTable의 goToPage에서 이미 pageNum - 1을 전달하므로 그대로 사용
    setPage(newPage);
  };

  const calculateTimeDifference = (startTime: string, endTime: string) => {
    // 날짜 문자열을 Date 객체로 변환
    const start = new Date(startTime);
    const end = new Date(endTime);

    // getTime()을 사용하여 숫자로 변환 후 시간 차이를 밀리초로 계산
    const diffInMs = end.getTime() - start.getTime();

    // 밀리초를 시간으로 변환 (1시간 = 3600000ms)
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));

    return diffInHours;
  };

  const {
    mutateAsync: putAdminUseGroupRequestMutate,
    isPending: isPutAdminUseGroupRequestPending,
  } = useMutation({
    mutationFn: (reqData: REQUEST_FORM_TYPE) =>
      putAdminUseGroupRequest({
        pathParams: {
          requestId: reqData?.id || -1,
        },
        bodyParams: {
          approved: reqData?.approved || false,
          rejectReason: reqData?.rejectReason,
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        useGroupRequestRefetch();
        setIsApproveModal(false);
        setIsRejectModal(false);
        toastMessage({
          message: "요청 처리 성공",
          type: "success",
        });
      } else {
        toastMessage({
          message: "요청 처리 실패",
          type: "error",
        });
      }
    },
    onError: () => {
      toastMessage({
        message: "요청 처리 중 오류가 발생했습니다",
        type: "error",
      });
    },
  });

  // 페이지 변경 시 선택 상태 초기화
  useEffect(() => {
    handleResetSelected();
  }, [page, handleResetSelected]);

  // 통합된 입실/퇴실 처리 함수
  const handleRequestConfirm = async (reqData: REQUEST_FORM_TYPE) => {
    await putAdminUseGroupRequestMutate(reqData);
  };

  const columns: Column<GetAdminUseGroupRequestContent>[] = [
    {
      key: "name",
      title: "사용자 이름",
      render: (data) => (
        <div className="text-sm font-medium text-gray-900">
          {data.groupName}
        </div>
      ),
    },
    {
      key: "phoneNumber",
      title: "연락처",
      render: (data) => (
        <div className="text-sm text-gray-900">{data.requesterName}</div>
      ),
    },
    {
      key: "joinedAt",
      title: "요청일시",
      render: (data) => (
        <div className={"flex flex-col items-start"}>
          <Text variant={"secondary"}>
            {data.createdAt ? displayDateTime(data.createdAt) : "-"}
          </Text>
        </div>
      ),
    },
    {
      key: "joinedAt",
      title: "이용 예정 날짜",
      render: (data) => (
        <div className={"flex flex-col items-start justify-center gap-2"}>
          <div className={"flex flex-col items-start"}>
            <Text variant={"secondary"}>
              {data.usageStartAt ? displayDateTime(data.usageStartAt) : "-"}
            </Text>
          </div>
          <div>~</div>
          <div className={"flex flex-col items-start"}>
            <Text variant={"secondary"}>
              {data.usageEndAt ? displayDateTime(data.usageEndAt) : "-"}
            </Text>
          </div>
        </div>
      ),
    },
    {
      key: "usageTime",
      title: "사용 시간",
      render: (data) => (
        <div className={"flex flex-col items-start"}>
          <Text variant={"secondary"}>
            {calculateTimeDifference(data.usageStartAt, data.usageEndAt)} 시간
          </Text>
        </div>
      ),
    },
    {
      key: "joinedAt",
      title: "반려동물 사이즈",
      render: (data) => (
        <div className={"flex flex-col items-start"}>
          <Text variant={"secondary"}>5Kg</Text>
        </div>
      ),
    },
    {
      key: "requestConfirm",
      title: ``,
      render: (data) => {
        const isLoading = isPutAdminUseGroupRequestPending;

        // 상태별 렌더링
        switch (data.status) {
          case USAGES_REQUEST_STATUS_ENUM.PENDING:
            // PENDING 상태: 수락, 반려 버튼 표시
            return (
              <div className={"flex gap-2 w-1/2"}>
                <Button
                  size={"sm"}
                  disabled={isLoading}
                  onClick={() => {
                    setSelectReq({
                      id: data.id,
                      name: data.requesterName || "",
                      userId: data.requesterId,
                      usageTime: calculateTimeDifference(
                        data.usageStartAt,
                        data.usageEndAt,
                      ),
                      petIds: data.petIds,
                      phoneNumber: "",
                      requestAt: data.createdAt || "",
                      approved: true,
                    });
                    setIsApproveModal(true);
                  }}
                >
                  수락
                </Button>
                <Button
                  size={"sm"}
                  variant={"destructive"}
                  onClick={() => {
                    setSelectReq({
                      id: data.id,
                      name: data.requesterName || "",
                      userId: data.requesterId,
                      usageTime: calculateTimeDifference(
                        data.usageStartAt,
                        data.usageEndAt,
                      ),
                      petIds: data.petIds,
                      phoneNumber: "",
                      requestAt: data.createdAt || "",
                      approved: false,
                    });
                    setIsRejectModal(true);
                  }}
                >
                  반려
                </Button>
              </div>
            );

          case USAGES_REQUEST_STATUS_ENUM.APPROVED:
            // APPROVED 상태: 파란색 "수락" 텍스트
            return (
              <div className="text-blue-600 font-medium text-sm">수락</div>
            );

          case USAGES_REQUEST_STATUS_ENUM.REJECTED:
            // REJECTED 상태: 빨간색 "반려" 텍스트
            return <div className="text-red-600 font-medium text-sm">반려</div>;

          case USAGES_REQUEST_STATUS_ENUM.CANCELED:
            // CANCELED 상태: 회색 "사용자 취소" 텍스트
            return (
              <div className="text-gray-500 font-medium text-sm">
                사용자 취소
              </div>
            );

          default:
            // 예상치 못한 상태의 경우 빈 div 반환
            return <div></div>;
        }
      },
    },
  ];

  // 검색 제출 핸들러
  const onSearchSubmit = (data: REQUEST_SEARCH_FORM_TYPE) => {
    setSearchQuery(data);
    setPage(0); // 검색 시 첫 페이지로 이동
  };

  // 검색 초기화 핸들러
  const handleReset = () => {
    reset({
      startDate: null,
      endDate: null,
      requesterId: null,
      status: null,
      petId: null,
    });
    setSearchQuery({
      startDate: null,
      endDate: null,
      requesterId: null,
      status: null,
      petId: null,
    });
    setPage(0); // 초기화 시 첫 페이지로 이동
  };

  return (
    <div className={"min-h-screen"}>
      <FunctionLayout
        title="요청 목록"
        description={`총 ${useGroupRequestList?.data?.totalElements || 0}개`}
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
        </div>
      </FunctionLayout>

      {isSearchQueryOpen && (
        <SearchLayout
          searchQueryProps={{
            phone: {
              label: "사용자 휴대전화",
              type: "input",
              config: {
                ...register("requesterId"),
              },
            },
            name: {
              label: "반려동물 아이디",
              type: "input",
              config: {
                ...register("petId"),
              },
            },
          }}
          onSubmit={handleSubmit(onSearchSubmit)}
          onReset={handleReset}
        />
      )}

      <DataTable<GetAdminUseGroupRequestContent & { id: string | number }>
        data={paginatedData}
        columns={columns}
        isLoading={isDatTableLoading}
        selectable={false}
        getRowId={getRowId}
        showPagination={true}
        pageList={pageList}
        currentPage={page}
        handleNextPage={handleNextPage}
        handlePrevPage={handlePrevPage}
        handlePageChange={handlePageChange}
        totalItems={useGroupRequestList?.data?.totalElements}
        size={size}
      />

      {selectReq && (
        <>
          {isApproveModal && (
            <RequestConfirmModal
              title={"고객을 등록하시겠습니까?"}
              onClose={() => setIsApproveModal(false)}
              open={isApproveModal}
              requestData={selectReq}
              isLoading={isPutAdminUseGroupRequestPending}
              rightBtn={
                <Button
                  className="w-full"
                  size={"sm"}
                  disabled={isPutAdminUseGroupRequestPending}
                  onClick={() => handleRequestConfirm(selectReq)}
                >
                  등록
                </Button>
              }
              leftBtn={
                <Button
                  variant="outline"
                  size={"sm"}
                  onClick={() => setIsApproveModal(false)}
                  disabled={isPutAdminUseGroupRequestPending}
                >
                  취소
                </Button>
              }
            />
          )}

          {isRejectModal && (
            <RequestConfirmModal
              title={"고객을 반려하시겠습니까?"}
              onClose={() => setIsRejectModal(false)}
              open={isRejectModal}
              requestData={selectReq}
              isLoading={isPutAdminUseGroupRequestPending}
              onChangeRejectReason={(newRejectReason: string) => {
                setRejectReason(newRejectReason);
              }}
              rightBtn={
                <Button
                  variant={"destructive"}
                  className="w-full"
                  size={"sm"}
                  disabled={isPutAdminUseGroupRequestPending}
                  onClick={() =>
                    handleRequestConfirm({
                      ...selectReq,
                      rejectReason: rejectReason,
                    })
                  }
                >
                  반려
                </Button>
              }
              leftBtn={
                <Button
                  variant="outline"
                  size={"sm"}
                  onClick={() => setIsRejectModal(false)}
                  disabled={isPutAdminUseGroupRequestPending}
                >
                  취소
                </Button>
              }
            />
          )}
        </>
      )}
    </div>
  );
};

export default ManagerRequestManagePage;
