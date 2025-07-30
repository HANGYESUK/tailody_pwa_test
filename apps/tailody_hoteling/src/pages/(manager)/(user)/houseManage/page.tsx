import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Badge, Button, Option, Text, toastMessage } from "@repo/ui";
import DataTable, { Column } from "@/components/common/table/DataTable.tsx";
import useDataTableState from "@/hook/useDataTableState.ts";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  deleteNode,
  getNodesByGroupId,
  GetNodesByGroupIdQueryParams,
  GetNodesByGroupIdResponse,
  NodesByGroupIdData,
  postHouseCheckin,
  postHouseCheckout,
  postRegNode,
  putUpdateNode,
} from "@repo/api";
import { useAllGroups } from "@/hook/useAllGroups.ts";
import { UsageInfo, HOUSE_STATUS_ENUM } from "@repo/api";
import { useForm } from "react-hook-form";
import HouseProductModal, {
  HOUSE_FORM_TYPE,
} from "@/pages/(manager)/(user)/houseManage/components/modal/HouseProductModal.tsx";
import HouseCheckInOutModal, {
  USER_FORM_TYPE,
} from "@/pages/(manager)/(user)/houseManage/components/modal/chekInOutModal/HouseCheckInOutModal.tsx";
import HouseDetailModal from "@/pages/(manager)/(user)/houseManage/components/modal/detailModal/HouseDetailModal.tsx";

const ManagerHouseManagePage = () => {
  const { selectedGroup } = useAllGroups();
  const location = useLocation();
  const navigate = useNavigate();
  const { tab } = useParams<{ tab?: string }>();

  // URL 상태 관리
  const isDetailRoute = location.pathname.includes(
    "/manager/house-manage/detail",
  );

  // URL에서 nodeId와 houseId 파라미터 추출
  const urlParams = new URLSearchParams(location.search);
  const nodeIdFromUrl = urlParams.get("nodeId");
  const houseIdFromUrl = urlParams.get("houseId");

  // 검색 상태 관리
  const [searchQuery, setSearchQuery] =
    useState<GetNodesByGroupIdQueryParams>();

  // react-hook-form 설정
  const {
    handleSubmit,
    register,
    setValue,
    watch,
    reset,
    formState: { errors, isDirty },
  } = useForm<GetNodesByGroupIdQueryParams>({
    defaultValues: {
      userPhone: null,
      occupied: null,
      status: null,
    },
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
  const [selectCheckedData, setSelectCheckedData] = useState<UsageInfo>();
  const [selectHouseSerialNum, setSelectHouseSerialNum] = useState<string>();
  const [selectNodeId, setSelectNodeId] = useState<number>(-1);
  const [selectHouseId, setSelectHouseId] = useState<number>(-1);

  const {
    data: houseList,
    isLoading: isHouseListLoading,
    refetch: refetchHouseList,
  } = useQuery({
    queryKey: ["getNodesByGroupId", selectedGroup?.id, searchQuery],
    enabled: !!selectedGroup?.id || !isDirty,
    queryFn: () => {
      // selectedGroup?.id가 undefined가 아님을 TypeScript에게 보장
      if (selectedGroup?.id) {
        return getNodesByGroupId({
          pathParams: { groupId: selectedGroup.id },
          queryParams: { ...searchQuery },
        });
      }
    },
  });

  const {
    paginatedData,
    selectedItems,
    isAllSelected,
    handleSelectRow,
    handleSelectAll,
    handleResetSelected,
    getRowId,
    isDatTableLoading,
  } = useDataTableState<GetNodesByGroupIdResponse[number]>({
    isLoading: isHouseListLoading || isHouseListLoading,
    tableData: houseList?.data || [],
    usePagination: false,
  });

  const activeOptions: Option[] = [
    {
      label: "미입실",
      value: "false", // 오타 수정: "flase" -> "false"
    },
    {
      label: "사용중",
      value: "true",
    },
  ];

  const statusOptions: Option[] = [
    {
      label: "정상",
      value: HOUSE_STATUS_ENUM.NORMAL,
    },
    {
      label: "경고",
      value: HOUSE_STATUS_ENUM.WARNING,
    },
    {
      label: "위험",
      value: HOUSE_STATUS_ENUM.ERROR,
    },
  ];

  const {
    mutateAsync: postHouseCheckinMutate,
    isPending: isPostHouseCheckinPending,
  } = useMutation({
    mutationFn: (userData: USER_FORM_TYPE) =>
      postHouseCheckin({
        pathParams: {
          groupId: selectedGroup?.id || -1,
        },
        bodyParams: {
          houseId: selectHouseId,
          petIds: userData.petIds,
          userId: userData.userId,
          checkInTime: new Date().toISOString(),
          note: userData.note || "",
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        refetchHouseList();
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
          groupId: selectedGroup?.id || -1,
        },
        bodyParams: {
          usageIds: usageIds,
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        refetchHouseList();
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

  const { mutateAsync: postRegHouseMutate, isPending: isPostRegHousePending } =
    useMutation({
      mutationFn: (house: HOUSE_FORM_TYPE) =>
        postRegNode({
          bodyParams: {
            groupId: selectedGroup?.id || -1,
            displayName: house.name,
            serialNumber: house.serialNumber,
          },
        }),
      onSuccess: (data) => {
        if (data.success) {
          refetchHouseList();
          setIsAddHouseModalOpen(false);
          toastMessage({
            message: "하우스 등록 성공",
            type: "success",
          });
        } else {
          toastMessage({
            message: "하우스 등록 실패",
            type: "error",
          });
        }
      },
      onError: () => {
        toastMessage({
          message: "하우스 등록 중 오류가 발생했습니다",
          type: "error",
        });
      },
    });

  const { mutateAsync: updateNode, isPending: isUpdateNodePending } =
    useMutation({
      mutationFn: (house: HOUSE_FORM_TYPE) =>
        putUpdateNode({
          pathParams: {
            nodeId: selectNodeId,
          },
          bodyParams: {
            groupId: selectedGroup?.id || -1,
            displayName: house.name,
          },
        }),
      onSuccess: (data) => {
        if (data.success) {
          refetchHouseList();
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
          nodeId: selectNodeId,
        },
        queryParams: {
          groupId: selectedGroup?.id || -1,
        },
      }),
    onSuccess: (data) => {
      if (data.success) {
        refetchHouseList();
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
    if (nodeIdFromUrl && houseIdFromUrl) {
      setSelectNodeId(parseInt(nodeIdFromUrl));
      setSelectHouseId(parseInt(houseIdFromUrl));
    }
  }, [nodeIdFromUrl, houseIdFromUrl]);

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

  const calculateDuration = (
    startIsoString: string,
    endIsoString?: string,
  ): string => {
    try {
      const startUtcString = startIsoString.endsWith("Z")
        ? startIsoString
        : startIsoString + "Z";
      const startDate = new Date(startUtcString);

      let endDate: Date;
      if (endIsoString) {
        const endUtcString = endIsoString.endsWith("Z")
          ? endIsoString
          : endIsoString + "Z";
        endDate = new Date(endUtcString);
      } else {
        endDate = new Date();
      }

      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        throw new Error("Invalid date string");
      }

      const diffMs = endDate.getTime() - startDate.getTime();

      if (diffMs < 0) {
        return "0분";
      }

      const diffMinutes = Math.floor(diffMs / (1000 * 60));
      const hours = Math.floor(diffMinutes / 60);
      const minutes = diffMinutes % 60;

      if (hours > 0 && minutes > 0) {
        return `${hours}시간 ${minutes}분`;
      } else if (hours > 0) {
        return `${hours}시간`;
      } else if (minutes > 0) {
        return `${minutes}분`;
      } else {
        return "0분";
      }
    } catch (error) {
      console.error("Duration calculation error:", error);
      return "Invalid Duration";
    }
  };

  // 퇴실 처리 준비 - 사용 내역 설정
  const prepareCheckout = (serialNum: string, usageData: UsageInfo) => {
    setIsCheckoutModal(true);
    setSelectCheckedData(usageData);
    setSelectHouseSerialNum(serialNum);
  };

  // 통합된 입실/퇴실 처리 함수
  const handleCheckInOut = async (userData?: USER_FORM_TYPE) => {
    if (isCheckinModal && userData) {
      // 입실 처리
      await postHouseCheckinMutate(userData);
    } else if (isCheckoutModal && selectCheckedData) {
      // 퇴실 처리
      await postHouseCheckoutMutate([selectCheckedData.id]);
    }
  };

  // 상세 모달 닫기 함수
  const handleDetailModalClose = () => {
    navigate("/manager/house-manage");
  };

  // 컬럼 정의
  const columns: Column<NodesByGroupIdData>[] = [
    {
      key: "serialNumber",
      title: "시리얼 번호",
      render: (data) => (
        <div className="text-sm font-medium text-gray-900">
          {data.serialNumber}
        </div>
      ),
    },
    {
      key: "id",
      title: "노드 아이디",
    },
    {
      key: "productModel",
      title: "제품 모델",
      render: (data) => (
        <div className={"flex flex-col items-start"}>
          <Text variant={"secondary"} bold>
            {data.house ? data.house.displayName : "-"}
          </Text>
        </div>
      ),
    },
    {
      key: "activeState",
      title: "활성화 상태",
      align: "center",
      render: (data) => (
        <Badge status={data.connected ? "success" : "error"}>
          {data.connected ? "정상" : "비정상"}
        </Badge>
      ),
    },
    {
      key: "ownerInfo",
      title: "이용자 정보",
      render: (data) => (
        <div className={"flex flex-col items-start"}>
          <Text variant={"label"}>
            {data.usageInfo ? data.usageInfo.userInfo.name : "-"}
          </Text>
        </div>
      ),
    },
    {
      key: "enterState",
      title: "입실 상태",
      render: (data) => (
        <Badge status={data.usageInfo !== null ? "error" : "success"}>
          {data.usageInfo !== null ? "사용중" : "미입실"}
        </Badge>
      ),
    },
    {
      key: "enterOut",
      title: "입/퇴실 처리",
      render: (data) => {
        const isUseabled = data.usageInfo === null;
        const isLoading =
          isPostHouseCheckinPending || isPostHouseCheckoutPending;

        return (
          <Button
            variant={`${isUseabled ? "default" : "outline"}`}
            size={"sm"}
            disabled={isLoading || !data.house}
            onClick={() => {
              if (isUseabled) {
                setIsCheckinModal(true);
                setSelectHouseSerialNum(data.serialNumber);
                setSelectNodeId(data.id);
                setSelectHouseId(data.house.id);
              } else if (data.usageInfo) {
                prepareCheckout(data.serialNumber, data.usageInfo);
                setSelectNodeId(data.id);
                setSelectHouseId(data.house.id);
              }
            }}
          >
            {isLoading
              ? "처리중..."
              : !data.house
                ? "입/퇴실 불가"
                : isUseabled
                  ? "입실 처리"
                  : "퇴실 처리"}
          </Button>
        );
      },
    },
    {
      key: "info",
      title: "",
      render: (node) => (
        <Button
          variant={"ghost"}
          className={"text-blue-500 font-bold"}
          onClick={() => {
            navigate(
              `${node.house?.id ? `/manager/house-manage/detail?nodeId=${node.id}&houseId=${node.house.id}` : `/manager/house-manage/detail?nodeId=${node.id}`}`,
            );
          }}
        >
          상세보기
        </Button>
      ),
    },
    {
      key: "update",
      title: "",
      render: (data) => (
        <Button
          variant={"ghost"}
          className={"text-gray-500 font-bold"}
          disabled={isUpdateNodePending || isNodeDelPending}
          onClick={() => {
            setEditHouseData({
              serialNumber: data.serialNumber,
              name: data?.house?.displayName || "",
              groupId: selectedGroup?.id || -1,
            });
            setSelectNodeId(data.id);
            setIsEditHouseModalOpen(true);
          }}
        >
          {isUpdateNodePending || isNodeDelPending ? "처리중..." : "수정하기"}
        </Button>
      ),
    },
  ];

  // 검색 제출 핸들러
  const onSearchSubmit = (data: GetNodesByGroupIdQueryParams) => {
    console.log("onSearchSubmit", data);
    setSearchQuery(data);
  };

  // 검색 초기화 핸들러
  const handleReset = () => {
    reset();
    setSearchQuery({
      userPhone: null,
      occupied: null,
      status: null,
    });
  };

  return (
    <div className={"min-h-screen"}>
      <FunctionLayout
        title="하우스 관리"
        description={`총 ${houseList?.data?.length || 0}개`}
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
            size={"sm"}
            disabled={selectedItems.length === 0}
          >
            삭제
          </Button>
          <Button
            className={"px-4 py-2 rounded-md"}
            size={"sm"}
            disabled={isPostRegHousePending}
            onClick={() => setIsAddHouseModalOpen(true)}
          >
            {isPostRegHousePending ? "등록중..." : "하우스 등록"}
          </Button>
        </div>
        <HouseProductModal
          onClose={() => setIsAddHouseModalOpen(false)}
          onSubmit={async (data) => {
            await postRegHouseMutate(data);
          }}
          open={isAddHouseModalOpen}
          title={"하우스 등록"}
        />
      </FunctionLayout>

      {isSearchQueryOpen && (
        <SearchLayout
          searchQueryProps={{
            userPhone: {
              label: "사용자 연락처",
              type: "input",
              config: {
                ...register("userPhone"),
              },
            },
            activeState: {
              label: "활성화 상태",
              type: "select",
              config: {
                value: watch("status") || "",
                ...register("status"),
                onValueChange: (option: string) =>
                  // TODO never타입 수정 25.06.02
                  setValue("status", option as never),
                options: statusOptions,
              },
            },
            enterState: {
              label: "입실 상태",
              type: "select",
              config: {
                value: `${watch("occupied") ? watch("occupied") : ""}`,
                ...register("occupied"),
                onValueChange: (option: string) =>
                  // TODO never타입 수정 25.06.02
                  setValue("occupied", (option === "true") as never),
                options: activeOptions,
              },
            },
          }}
          onSubmit={handleSubmit(onSearchSubmit)}
          onReset={handleReset}
        />
      )}

      <DataTable<NodesByGroupIdData>
        data={paginatedData}
        columns={columns}
        isLoading={isDatTableLoading}
        selectable={false}
        selectedItems={selectedItems}
        onSelectRow={handleSelectRow}
        onSelectAll={handleSelectAll}
        isAllSelected={isAllSelected}
        onResetSelected={handleResetSelected}
        getRowId={getRowId}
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

      {selectHouseSerialNum && (
        <>
          {isCheckinModal && (
            <HouseCheckInOutModal
              title={"입실 처리"}
              onClose={() => setIsCheckinModal(false)}
              open={isCheckinModal}
              productSerialNum={selectHouseSerialNum}
              onConfirm={handleCheckInOut}
              isLoading={isPostHouseCheckinPending}
            />
          )}

          {isCheckoutModal && (
            <HouseCheckInOutModal
              title={"퇴실 처리"}
              onClose={() => setIsCheckoutModal(false)}
              open={isCheckoutModal}
              userData={
                selectCheckedData
                  ? {
                      id: selectCheckedData.id,
                      petIds: [selectCheckedData.pet.id],
                      name: selectCheckedData.userInfo.name,
                      userId: selectCheckedData.userInfo.id,
                      phoneNumber: selectCheckedData.userInfo.phoneNumber,
                      note: "",
                    }
                  : undefined
              }
              onConfirm={handleCheckInOut}
              productSerialNum={selectHouseSerialNum}
              isLoading={isPostHouseCheckoutPending}
            >
              <div>
                <Text variant="label" className="text-md mb-2">
                  사용 내역
                </Text>
                <div className="w-full border-t border-neutral-200 pt-2">
                  <div className="flex justify-between py-2">
                    <Text className="text-neutral-400">입실시</Text>
                    <Text>
                      {convertStringToDate(
                        selectCheckedData?.checkInTime || "",
                      )}
                    </Text>
                  </div>
                  <div className="flex justify-between py-2">
                    <Text className="text-neutral-400">사용시간</Text>
                    <Text>
                      {calculateDuration(selectCheckedData?.checkInTime || "")}
                    </Text>
                  </div>
                </div>
              </div>
            </HouseCheckInOutModal>
          )}
        </>
      )}

      {/* URL 기반 상세 모달 */}
      {isDetailRoute && nodeIdFromUrl && (
        <HouseDetailModal
          open={true}
          onClose={handleDetailModalClose}
          houseId={parseInt(houseIdFromUrl || "-1")}
          nodeId={parseInt(nodeIdFromUrl)}
          defaultTab={tab}
        />
      )}
    </div>
  );
};

export default ManagerHouseManagePage;
