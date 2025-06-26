import React, { useEffect, useMemo, useState } from "react";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Button, Text, toastMessage } from "@repo/ui";
import DataTable, { Column } from "@/components/common/DataTable.tsx";
import useDataTableState from "@/hook/useDataTableState.ts";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  getMemberDetailsByGroupId,
  GetMemberDetailsByGroupIdContent,
  MEMBER_ROLE_ENUM,
  postHouseCheckin,
  postHouseCheckout,
} from "@repo/api";
import { useGroups } from "@/hook/useGroups.ts";
import { useForm } from "react-hook-form";
import formatDateTime from "@/utils/formatDateTime.ts";
import { CHECKINOUT_FORM_TYPE } from "@/pages/(manager)/userManage/modal/checkInOutModal/HouseCheckInOutModal.tsx";
import RequestConfirmModal, {
  REQUEST_FORM_TYPE,
} from "@/pages/(manager)/requestManage/modal/RequestConfirmModal.tsx";

type UserManageSearchQuery = {
  name?: string | null;
  phone?: string | null;
};

const ManagerRequestManagePage = () => {
  const { selectedGroup } = useGroups();
  const [page, setPage] = useState(0);
  const [size] = useState(10); // 페이지 크기 설정

  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState<UserManageSearchQuery>();

  // react-hook-form 설정
  const { handleSubmit, register, reset } = useForm<UserManageSearchQuery>({
    mode: "onSubmit",
  });

  // 검색 바
  const [isSearchQueryOpen, setIsSearchQueryOpen] = useState(false);

  // 입/퇴실 모달
  const [isApproveModal, setIsApproveModal] = useState(false);
  const [isRejectModal, setIsRejectModal] = useState(false);
  const [selectUser, setSelectUser] = useState<REQUEST_FORM_TYPE>();

  const {
    data: userList,
    refetch: userListRefetch,
    isLoading: isUserListLoading,
  } = useQuery({
    queryKey: [
      "getUserListByGroupId",
      selectedGroup?.id,
      searchQuery,
      page,
      size,
    ],
    queryFn: () =>
      getMemberDetailsByGroupId({
        pathParams: {
          groupId: selectedGroup?.id?.toString() || "",
        },
        queryParams: {
          role: MEMBER_ROLE_ENUM.CUSTOMER,
          page,
          size,
          ...searchQuery,
        },
      }),
    enabled: selectedGroup?.id !== undefined,
  });

  // 안전한 데이터 처리
  const safeUserData = userList?.data?.content || [];
  const totalPages = userList?.data?.totalPages || 0;

  const { paginatedData, handleResetSelected, getRowId, isDatTableLoading } =
    useDataTableState<
      GetMemberDetailsByGroupIdContent & { id: string | number }
    >({
      isLoading: isUserListLoading,
      tableData: safeUserData.map((row) => ({
        ...row,
        id: row.userId,
      })),
      usePagination: false, // 서버 사이드 페이지네이션 사용 시 false
    });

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

  // TODO 고객 등록 API로 대체
  const {
    mutateAsync: postHouseCheckinMutate,
    isPending: isPostHouseCheckinPending,
  } = useMutation({
    mutationFn: (userData: CHECKINOUT_FORM_TYPE) =>
      postHouseCheckin({
        pathParams: {
          groupId: selectedGroup?.id || -1,
        },
        bodyParams: {
          houseId: userData.houseId || -1,
          petIds: userData.petIds || [],
          userId: userData.userId || "",
          note: userData.note || "",
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        userListRefetch();
        setIsApproveModal(false);
        toastMessage({
          message: "입실 처리 성공",
          type: "success",
        });
      } else {
        toastMessage({
          message: "입실 처리 실패",
          type: "error",
        });
      }
    },
    onError: () => {
      toastMessage({
        message: "입실 처리 중 오류가 발생했습니다",
        type: "error",
      });
    },
  });

  // TODO 고객 반려 API로 대체
  const {
    mutateAsync: postHouseCheckoutMutate,
    isPending: isPostHouseCheckoutPending,
  } = useMutation({
    mutationFn: (usageIds: number[]) =>
      postHouseCheckout({
        pathParams: {
          groupId: selectedGroup?.id || -1,
        },
        bodyParams: {
          usageIds: usageIds,
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        userListRefetch();
        setIsRejectModal(false);
        toastMessage({
          message: "퇴실 처리 성공",
          type: "success",
        });
      } else {
        toastMessage({
          message: "퇴실 처리 실패",
          type: "error",
        });
      }
    },
    onError: () => {
      toastMessage({
        message: "퇴실 처리 중 오류가 발생했습니다",
        type: "error",
      });
    },
  });

  // 페이지 변경 시 선택 상태 초기화
  useEffect(() => {
    handleResetSelected();
  }, [page, handleResetSelected]);

  // 통합된 입실/퇴실 처리 함수
  const handleRequestConfirm = async (userData?: CHECKINOUT_FORM_TYPE) => {
    if (isRejectModal && userData?.usageId) {
      // 퇴실 처리
      await postHouseCheckoutMutate([userData.usageId]);
    } else if (isApproveModal && userData) {
      // 입실 처리
      await postHouseCheckinMutate(userData);
    }
  };

  const columns: Column<GetMemberDetailsByGroupIdContent>[] = [
    {
      key: "name",
      title: "사용자 이름",
      render: (data) => (
        <div className="text-sm font-medium text-gray-900">{data.name}</div>
      ),
    },
    {
      key: "phoneNumber",
      title: "연락처",
      render: (data) => (
        <div className="text-sm text-gray-900">{data.phoneNumber}</div>
      ),
    },
    {
      key: "joinedAt",
      title: "요청일",
      render: (data) => (
        <div className={"flex flex-col items-start"}>
          <Text variant={"secondary"}>
            {data.joinedAt ? formatDateTime(data.joinedAt) : "-"}
          </Text>
        </div>
      ),
    },
    {
      key: "requestConfirm",
      title: "",
      render: (data) => {
        const isLoading =
          isPostHouseCheckinPending || isPostHouseCheckoutPending;

        return (
          <div className={"flex gap-2 w-1/2"}>
            <Button
              size={"sm"}
              disabled={isLoading}
              onClick={() => {
                setSelectUser({
                  id: data.userId,
                  name: data.name || "",
                  userId: data.userId,
                  phoneNumber: data.phoneNumber || "",
                  requestAt: data.joinedAt || "",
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
                setSelectUser({
                  id: data.userId,
                  name: data.name || "",
                  userId: data.userId,
                  phoneNumber: data.phoneNumber || "",
                  requestAt: data.joinedAt || "",
                });
                setIsRejectModal(true);
              }}
            >
              삭제
            </Button>
          </div>
        );
      },
    },
  ];

  // 검색 제출 핸들러
  const onSearchSubmit = (data: UserManageSearchQuery) => {
    setSearchQuery(data);
    setPage(0); // 검색 시 첫 페이지로 이동
  };

  // 검색 초기화 핸들러
  const handleReset = () => {
    reset({
      name: null,
      phone: null,
    });
    setSearchQuery({
      name: null,
      phone: null,
    });
    setPage(0); // 초기화 시 첫 페이지로 이동
  };

  return (
    <div className={"min-h-screen"}>
      <FunctionLayout
        title="요청 목록"
        description={`총 ${userList?.data?.totalElements || 0}개`}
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
              label: "사용자 연락처",
              type: "input",
              config: {
                ...register("phone"),
              },
            },
            name: {
              label: "이름",
              type: "input",
              config: {
                ...register("name"),
              },
            },
          }}
          onSubmit={handleSubmit(onSearchSubmit)}
          onReset={handleReset}
        />
      )}

      <DataTable<GetMemberDetailsByGroupIdContent & { id: string | number }>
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
        totalItems={userList?.data?.totalElements}
        size={size}
      />

      {selectUser && (
        <>
          {isApproveModal && (
            <RequestConfirmModal
              title={"고객을 등록하시겠습니까?"}
              onClose={() => setIsApproveModal(false)}
              open={isApproveModal}
              requestData={selectUser}
              onConfirm={handleRequestConfirm}
              isLoading={isPostHouseCheckinPending}
              rightBtn={
                <Button
                  className="w-full"
                  size={"sm"}
                  disabled={isPostHouseCheckinPending}
                >
                  등록
                </Button>
              }
              leftBtn={
                <Button
                  variant="outline"
                  size={"sm"}
                  onClick={() => setIsApproveModal(false)}
                  disabled={isPostHouseCheckinPending}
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
              requestData={selectUser}
              onConfirm={handleRequestConfirm}
              isLoading={isPostHouseCheckinPending}
              rightBtn={
                <Button
                  variant={"destructive"}
                  className="w-full"
                  size={"sm"}
                  disabled={isPostHouseCheckinPending}
                >
                  반려
                </Button>
              }
              leftBtn={
                <Button
                  variant="outline"
                  size={"sm"}
                  onClick={() => setIsRejectModal(false)}
                  disabled={isPostHouseCheckinPending}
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
