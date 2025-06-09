import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Badge, Button, Text, toastMessage } from "@repo/ui";
import DataTable, { Column } from "@/components/common/DataTable.tsx";
import useDataTableState from "@/hook/useDataTableState.ts";
import HouseProductModal, {
  HOUSE_FORM_TYPE,
} from "@/pages/houseManage/modal/HouseProductModal.tsx";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  deleteNode,
  getMemberDetailsByGroupId,
  postAdminUserCustomer,
  postHouseCheckin,
  postHouseCheckout,
  putUpdateNode,
} from "@repo/api";
import { useGroups } from "@/hook/useGroups.ts";
import { useForm } from "react-hook-form";
import { RESIDENCE_STATUS_ENUM } from "@repo/api/@types/nodes.ts";
import { MEMBER_ROLE_ENUM } from "@repo/api/@types/group.ts";
import { GetMemberDetailsByGroupIdContent } from "@repo/api/group/getMemberDetailsByGroupId.ts";
import formatDateTime from "@/utils/formatDateTime.ts";
import UserRegModal, {
  UserFormType,
} from "@/pages/userManage/modal/userRegModal/UserRegModal.tsx";
import HouseCheckInOutModal, {
  CHECKINOUT_FORM_TYPE,
} from "@/pages/userManage/modal/checkInOutModal/HouseCheckInOutModal.tsx";
import UserDetailModal from "@/pages/userManage/modal/detailModal/UserDetailModal.tsx";

type UserManageSearchQuery = {
  name?: string | null;
  phone?: string | null;
};

const UserManage = () => {
  const { selectedGroup } = useGroups();
  const location = useLocation();
  const navigate = useNavigate();
  const { tab } = useParams<{ tab?: string }>();
  const [page, setPage] = useState(0);
  const [size] = useState(10); // 페이지 크기 설정

  // URL 상태 관리
  const isDetailRoute = location.pathname.includes("/user-manage/detail");

  // URL에서 nodeId와 houseId 파라미터 추출
  const urlParams = new URLSearchParams(location.search);
  const userIdFromUrl = urlParams.get("userId");

  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState<UserManageSearchQuery>();

  // react-hook-form 설정
  const { handleSubmit, register, reset } = useForm<UserManageSearchQuery>({
    mode: "onSubmit",
  });

  // 검색 바
  const [isSearchQueryOpen, setIsSearchQueryOpen] = useState(false);

  // 하우스 등록/수정 모달
  const [isAddHouseModalOpen, setIsAddHouseModalOpen] = useState(false);
  const [isEditHouseModalOpen, setIsEditHouseModalOpen] = useState(false);
  const [editHouseData, setEditHouseData] = useState<HOUSE_FORM_TYPE>();

  // 입/퇴실 모달
  const [isCheckinModal, setIsCheckinModal] = useState(false);
  const [isCheckoutModal, setIsCheckoutModal] = useState(false);
  const [selectUser, setSelectUser] = useState<CHECKINOUT_FORM_TYPE>();
  const [selectUserId, setSelectUserId] = useState<number>(-1);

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

  const {
    mutateAsync: postHouseCheckinMutate,
    isPending: isPostHouseCheckinPending,
  } = useMutation({
    mutationFn: (userData: CHECKINOUT_FORM_TYPE) =>
      postHouseCheckin({
        pathParams: {
          groupId: selectedGroup?.id?.toString() || "",
        },
        bodyParams: {
          houseId: parseInt(userData.houseId || "0"),
          petIds: userData.petIds,
          userId: userData.userId,
          note: userData.note || "",
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        userListRefetch();
        setIsCheckinModal(false);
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

  const {
    mutateAsync: postHouseCheckoutMutate,
    isPending: isPostHouseCheckoutPending,
  } = useMutation({
    mutationFn: (usageIds: number[]) =>
      postHouseCheckout({
        pathParams: {
          groupId: selectedGroup?.id?.toString() || "",
        },
        bodyParams: {
          usageIds: usageIds,
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        userListRefetch();
        setIsCheckoutModal(false);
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

  const { mutateAsync: postRegUserMutate, isPending: isRegUserPending } =
    useMutation({
      mutationFn: (userData: UserFormType) =>
        postAdminUserCustomer({
          bodyParams: {
            groupId: selectedGroup?.id,
            name: userData.name,
            phone: userData.phone,
            password: userData.password,
            groupRole: MEMBER_ROLE_ENUM.CUSTOMER,
            email: userData.email,
            emergencyContact: userData.emergencyContact,
          },
        }),
      onSuccess: (data) => {
        if (data.success) {
          userListRefetch();
          setIsAddHouseModalOpen(false);
          toastMessage({
            message: "사용자 등록 성공",
            type: "success",
          });
        } else {
          toastMessage({
            message: "사용자 등록 실패",
            type: "error",
          });
        }
      },
      onError: () => {
        toastMessage({
          message: "사용자 등록 중 오류가 발생했습니다",
          type: "error",
        });
      },
    });

  const { mutateAsync: updateNode, isPending: isUpdateNodePending } =
    useMutation({
      mutationFn: (house: HOUSE_FORM_TYPE) =>
        putUpdateNode({
          pathParams: {
            nodeId: selectUserId,
          },
          bodyParams: {
            groupId: selectedGroup?.id,
            displayName: house.name,
          },
        }),
      onSuccess: (data) => {
        if (data.success) {
          userListRefetch();
          setIsEditHouseModalOpen(false);
          toastMessage({
            message: "하우스 수정 성공",
            type: "success",
          });
        } else {
          toastMessage({
            message: "하우스 수정 실패",
            type: "error",
          });
        }
      },
      onError: () => {
        toastMessage({
          message: "하우스 수정 중 오류가 발생했습니다",
          type: "error",
        });
      },
    });

  const { mutateAsync: nodeDelete, isPending: isNodeDelPending } = useMutation({
    mutationFn: () =>
      deleteNode({
        pathParams: {
          nodeId: selectUserId,
        },
        queryParams: {
          groupId: selectedGroup?.id,
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        userListRefetch();
        setIsEditHouseModalOpen(false);
        toastMessage({
          message: "하우스가 삭제되었습니다.",
          type: "success",
        });
      } else {
        toastMessage({
          message: "하우스 삭제 실패",
          type: "error",
        });
      }
    },
    onError: () => {
      toastMessage({
        message: "하우스 삭제 중 오류가 발생했습니다",
        type: "error",
      });
    },
  });

  // URL에서 파라미터 설정
  useEffect(() => {
    if (userIdFromUrl) {
      setSelectUserId(parseInt(userIdFromUrl));
    }
  }, [userIdFromUrl]);

  useEffect(() => {
    if (selectedGroup?.id) {
      setEditHouseData((prev) => {
        if (!prev) {
          return {
            serialNumber: "",
            name: "",
            groupId: selectedGroup.id,
          };
        }
        return {
          ...prev,
          groupId: selectedGroup.id,
        };
      });
    }
  }, [selectedGroup]);

  // 페이지 변경 시 선택 상태 초기화
  useEffect(() => {
    handleResetSelected();
  }, [page, handleResetSelected]);

  // 통합된 입실/퇴실 처리 함수
  const handleCheckInOut = async (userData?: CHECKINOUT_FORM_TYPE) => {
    if (isCheckoutModal && userData?.usageId) {
      // 퇴실 처리
      await postHouseCheckoutMutate([parseInt(userData.usageId)]);
    } else if (isCheckinModal && userData) {
      // 입실 처리
      await postHouseCheckinMutate(userData);
    }
  };

  // 상세 모달 닫기 함수
  const handleDetailModalClose = () => {
    navigate("/user-manage");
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
      key: "residenceStatus",
      title: "입실상태",
      render: (data) => (
        <Badge
          status={
            data.residenceStatus === RESIDENCE_STATUS_ENUM.ACTIVE
              ? "error"
              : "success"
          }
        >
          {data.residenceStatus === RESIDENCE_STATUS_ENUM.ACTIVE
            ? "사용중"
            : "미입실"}
        </Badge>
      ),
    },
    {
      key: "joinedAt",
      title: "최근 이용일",
      align: "center",
      render: (data) => (
        <div className={"flex flex-col items-start"}>
          <Text variant={"secondary"}>
            {data.joinedAt ? formatDateTime(data.joinedAt) : "-"}
          </Text>
        </div>
      ),
    },
    {
      key: "petCount",
      title: "반려동물 수",
      render: (data) => (
        <div className={"flex flex-col items-start"}>
          <Text variant={"label"}>{data.petCount || 0}</Text>
        </div>
      ),
    },
    {
      key: "enterOut",
      title: "입/퇴실 처리",
      render: (data) => {
        const isAvailable = data.currentHouseUsageId === null;
        const isLoading =
          isPostHouseCheckinPending || isPostHouseCheckoutPending;

        return (
          <Button
            variant={isAvailable ? "default" : "outline"}
            size={"sm"}
            disabled={isLoading}
            onClick={() => {
              if (isAvailable) {
                setIsCheckinModal(true);
                setSelectUser({
                  id: data.userId,
                  name: data.name || "",
                  userId: data.userId,
                  phoneNumber: data.phoneNumber || "",
                });
              } else if (data.currentHouseUsageId) {
                setIsCheckoutModal(true);
                setSelectUser({
                  usageId: data.currentHouseUsageId,
                });
              }
            }}
          >
            {isLoading ? "처리중..." : isAvailable ? "입실 처리" : "퇴실 처리"}
          </Button>
        );
      },
    },
    {
      key: "info",
      title: "",
      render: (data) => (
        <Button
          variant={"ghost"}
          className={"text-blue-500 font-bold"}
          onClick={() => {
            navigate(`/user-manage/detail?userId=${data.userId}`);
          }}
        >
          상세보기
        </Button>
      ),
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
        title="사용자 관리"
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
          <Button
            className={"px-4 py-2 rounded-md"}
            size={"sm"}
            disabled={isRegUserPending}
            onClick={() => setIsAddHouseModalOpen(true)}
          >
            {isRegUserPending ? "등록중..." : "사용자 등록"}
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

      <HouseProductModal
        mode={"edit"}
        onClose={() => setIsEditHouseModalOpen(false)}
        open={isEditHouseModalOpen}
        title={"하우스 수정"}
        houseFormData={editHouseData}
        onSubmit={async (data) => {
          await updateNode(data);
        }}
        onDelete={nodeDelete}
        isLoading={isUpdateNodePending || isNodeDelPending}
      />

      {selectUser && (
        <>
          {isCheckinModal && (
            <HouseCheckInOutModal
              title={"입실 처리"}
              onClose={() => setIsCheckinModal(false)}
              open={isCheckinModal}
              userData={selectUser}
              onConfirm={handleCheckInOut}
              isLoading={isPostHouseCheckinPending}
            />
          )}

          {isCheckoutModal && (
            <HouseCheckInOutModal
              title={"퇴실 처리"}
              onClose={() => setIsCheckoutModal(false)}
              open={isCheckoutModal}
              userData={selectUser}
              onConfirm={handleCheckInOut}
              isLoading={isPostHouseCheckoutPending}
            />
          )}
        </>
      )}

      {/* URL 기반 상세 모달 */}
      {isDetailRoute && userIdFromUrl && (
        <UserDetailModal
          open={true}
          onClose={handleDetailModalClose}
          userId={userIdFromUrl}
          defaultTab={tab}
        />
      )}

      <UserRegModal
        onClose={() => setIsAddHouseModalOpen(false)}
        onSubmit={(data) => {
          postRegUserMutate(data);
        }}
        open={isAddHouseModalOpen}
        title={"사용자 등록"}
      />
    </div>
  );
};

export default UserManage;
