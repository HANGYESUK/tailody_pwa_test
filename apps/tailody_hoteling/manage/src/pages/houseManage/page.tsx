import React, { FormEvent, useState } from "react";
import SearchLayout from "@/components/layout/SearchLayout.tsx";
import FunctionLayout from "@/components/layout/FunctionLayout.tsx";
import { Badge, Button, Checkbox, Option, Text } from "@repo/ui";
import DataTable, { Column } from "@/components/common/DataTable.tsx";
import useDataTableState from "@/hook/useDataTableState.ts";
import houses, {
  HouseManageDataType,
} from "@/constants/house/HOUSEMANAGE_MOCK_DATA.ts";
import HouseProductModal, {
  HOUSE_FORM_TYPE,
} from "@/pages/houseManage/modal/HouseProductModal.tsx";
import HouseCheckInOutModal, {
  USER_FORM_TYPE,
  UsageDetail,
} from "@/pages/houseManage/modal/HouseCheckInOutModal.tsx";
import { IoIosArrowDown } from "react-icons/io";
import HouseDetailModal from "@/pages/houseManage/modal/detailModal/HouseDetailModal.tsx";

// 추가 옵션 타입 정의
type MoreOptionKey = "premium_upgrade" | "premium_food" | "health_check";

// 추가 옵션 상태 타입 정의
interface MoreOptionsState {
  premium_upgrade: boolean;
  premium_food: boolean;
  health_check: boolean;
}

// 추가 옵션 정의
const moreOptions: Array<{
  id: string;
  display: string;
  value: MoreOptionKey;
}> = [
  {
    id: "premium_upgrade",
    display: "프리미엄 업그레이드",
    value: "premium_upgrade",
  },
  {
    id: "premium_food",
    display: "최고급 간식 급여",
    value: "premium_food",
  },
  {
    id: "health_check",
    display: "기생충 검사",
    value: "health_check",
  },
];

const HouseManage = () => {
  // 검색 상태 관리
  const [searchQuery, setSearchQuery] = useState({
    ownerName: "",
    activeState: "",
    enterState: "",
  });

  const [page, setPage] = useState(0);

  // 검색 바
  const [isSearchQueryOpen, setIsSearchQueryOpen] = useState(false);

  // 하우스 등록/수정 모달
  const [isAddHouseModalOpen, setIsAddHouseModalOpen] = useState(false);
  const [isEditHouseModalOpen, setIsEditHouseModalOpen] = useState(false);
  const [editHouseData, setEditHouseData] = useState<HOUSE_FORM_TYPE>();

  // 입/퇴실 모달
  const [isCheckinModal, setIsCheckinModal] = useState(false);
  const [isCheckoutModal, setIsCheckoutModal] = useState(false);
  const [selectCheckedUser, setSelectCheckedUser] = useState<USER_FORM_TYPE>();
  const [selectHouseSerialNum, setSelectHouseSerialNum] = useState<number>();

  // 추가 옵션 상태 관리 (타입 안전성 개선)
  const [selectedMoreOptions, setSelectedMoreOptions] =
    useState<MoreOptionsState>({
      premium_upgrade: false, // 프리미엄 업그레이드
      premium_food: false, // 최고급 간식 급여
      health_check: false, // 기생충 검사
    });

  // 퇴실 모달에 표시할 사용 내역
  const [usageDetails, setUsageDetails] = useState<UsageDetail[]>([]);
  const [totalAmount, setTotalAmount] = useState("0원");

  const [moreOptionExpanded, setMoreOptionExpanded] = useState(true);

  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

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
  } = useDataTableState<HouseManageDataType>({
    page: page,
    onClickNextPage: () => setPage((prev) => prev + 1),
    onClickPrevPage: () => setPage((prev) => prev - 1),
    onClickPageNum: (newPage) => setPage(newPage),
    isLoading: isTestLoading,
    tableData: houses,
  });

  const activeOptions: Option[] = [
    {
      label: "정상",
      value: "ACTIVE",
    },
    {
      label: "비정상",
      value: "ERROR",
    },
  ];

  // 체크박스 상태 변경 핸들러 (타입 안전성 개선)
  const handleOptionChange = (optionValue: MoreOptionKey, checked: boolean) => {
    setSelectedMoreOptions((prev) => ({
      ...prev,
      [optionValue]: checked,
    }));
  };

  // 퇴실 처리 준비 - 사용 내역 설정
  const prepareCheckout = (serialNum: number, userData: USER_FORM_TYPE) => {
    // 입실 정보 가져오기 (실제로는 API에서 가져와야 함)
    const checkinData = localStorage.getItem(`checkin_${serialNum}`);
    const checkinInfo = checkinData
      ? JSON.parse(checkinData)
      : {
          timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
          options: "프리미엄 업그레이드, 최고급 간식 급여",
        };

    // 입실 시간 계산
    const checkinTime = new Date(checkinInfo.timestamp);
    const checkoutTime = new Date();

    // 사용 시간 계산
    const diffMs = checkoutTime.getTime() - checkinTime.getTime();
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    const usageTime = `${diffHrs}시간 ${diffMins}분`;

    // 요금 계산 (예시)
    const baseRate = 10000; // 시간당 기본 요금
    const optionRate = 5000; // 옵션당 추가 요금
    const selectedOptionCount = checkinInfo.options
      ? checkinInfo.options.split(", ").length
      : 0;
    const totalFee =
      baseRate * (diffHrs + (diffMins > 0 ? 1 : 0)) +
      optionRate * selectedOptionCount;

    // 체크인 시간 포맷팅
    const checkinFormat = `${checkinTime.getFullYear()}.${String(checkinTime.getMonth() + 1).padStart(2, "0")}.${String(checkinTime.getDate()).padStart(2, "0")} ${checkinTime.getHours() < 12 ? "오전" : "오후"} ${String(checkinTime.getHours() % 12 || 12).padStart(2, "0")}:${String(checkinTime.getMinutes()).padStart(2, "0")}`;

    // 체크아웃 시간 포맷팅
    const checkoutFormat = `${checkoutTime.getFullYear()}.${String(checkoutTime.getMonth() + 1).padStart(2, "0")}.${String(checkoutTime.getDate()).padStart(2, "0")} ${checkoutTime.getHours() < 12 ? "오전" : "오후"} ${String(checkoutTime.getHours() % 12 || 12).padStart(2, "0")}:${String(checkoutTime.getMinutes()).padStart(2, "0")}`;

    // 사용 내역 설정
    setUsageDetails([
      { label: "입실시간", value: checkinFormat },
      { label: "퇴실시간", value: checkoutFormat },
      { label: "사용시간", value: usageTime },
      { label: "추가옵션", value: checkinInfo.options || "없음" },
    ]);

    // 총 금액 설정
    setTotalAmount(`${totalFee.toLocaleString()}원`);

    // 퇴실 모달 열기
    setIsCheckoutModal(true);
    setSelectCheckedUser(userData);
    setSelectHouseSerialNum(serialNum);
  };

  // 컬럼 정의
  const columns: Column<HouseManageDataType>[] = [
    {
      key: "serialNum",
      title: "시리얼 번호",
      render: (house) => (
        <div className="text-sm font-medium text-gray-900">
          {house.serialNum}
        </div>
      ),
    },
    {
      key: "nodeId",
      title: "노드 아이디",
    },
    {
      key: "productModel",
      title: "제품 모델",
    },
    {
      key: "activeState",
      title: "활성화 상태",
      align: "center",
      render: (house) => (
        <Badge status={house.activeState ? "success" : "error"}>
          {house.activeState ? "정상" : "비정상"}
        </Badge>
      ),
    },
    {
      key: "ownerInfo",
      title: "소유자 정보",
      render: (house) => (
        <div className={"flex flex-col items-start"}>
          <Text variant={"label"}>{house.ownerInfo.name}</Text>
        </div>
      ),
    },
    {
      key: "enterState",
      title: "입실 상태",
      render: (house) => (
        <Badge status={house.sensorState ? "success" : "error"}>
          {house.sensorState ? "정상" : "비정상"}
        </Badge>
      ),
    },
    {
      key: "enterOut",
      title: "입/퇴실 처리",
      render: (house) => {
        const isUseabled = !house.activeState && !house.sensorState;
        return (
          <Button
            variant={`${isUseabled ? "secondary" : "outline"}`}
            size={"sm"}
            onClick={() => {
              if (isUseabled) {
                setIsCheckinModal(true);
                setSelectHouseSerialNum(house.serialNum);
              } else {
                // 퇴실 처리 준비
                const userData = {
                  name: house.ownerInfo.name,
                  petName: house.ownerInfo.name,
                  phoneNumber: house.ownerInfo.role,
                };
                prepareCheckout(house.serialNum, userData);
              }
            }}
          >
            {isUseabled ? "입실 처리" : "퇴실 처리"}
          </Button>
        );
      },
    },
    {
      key: "info",
      title: "",
      render: () => (
        <Button
          variant={"ghost"}
          className={"text-blue-500 font-bold"}
          onClick={() => {
            setIsDetailModalOpen(true);
          }}
        >
          상세보기
        </Button>
      ),
    },
    {
      key: "info",
      title: "",
      render: (house) => (
        <Button
          variant={"ghost"}
          className={"text-gray-500 font-bold"}
          onClick={() => {
            setEditHouseData({
              serialNumber: house.serialNum,
              displayName: house.id.toString(),
              productType: "MUTE_SQUARE",
              size: "SM",
            });
            setIsEditHouseModalOpen(true);
          }}
        >
          수정하기
        </Button>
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
      ownerName: "",
      activeState: "",
      enterState: "",
    });
  };

  return (
    <div className={"min-h-screen"}>
      <FunctionLayout title="하우스 관리" description={`총 ${houses.length}개`}>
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
            className={"px-4 py-2 rounded-md bg-blue-50 text-blue-500"}
            size={"sm"}
            onClick={() => setIsAddHouseModalOpen(true)}
          >
            하우스 등록
          </Button>
        </div>
        <HouseProductModal
          onClose={() => setIsAddHouseModalOpen(false)}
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
                value: searchQuery.ownerName,
                onChange: (e) =>
                  setSearchQuery((prev) => {
                    return {
                      ...prev,
                      ownerName: e.target.value,
                    };
                  }),
              },
            },
            activeState: {
              label: "활성화 상태",
              type: "select",
              config: {
                value: searchQuery.activeState,
                onValueChange: (option) => {
                  setSearchQuery((prev) => {
                    return {
                      ...prev,
                      activeState: option,
                    };
                  });
                },
                options: activeOptions,
              },
            },
            enterState: {
              label: "입실 상태",
              type: "select",
              config: {
                value: searchQuery.enterState,
                onValueChange: (option) => {
                  setSearchQuery((prev) => {
                    return {
                      ...prev,
                      enterState: option,
                    };
                  });
                },
                options: activeOptions,
              },
            },
          }}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />
      )}

      <DataTable<HouseManageDataType>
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

      <HouseProductModal
        onClose={() => setIsEditHouseModalOpen(false)}
        open={isEditHouseModalOpen}
        title={"하우스 수정"}
        houseFormData={editHouseData}
      />
      {selectHouseSerialNum && (
        <>
          <HouseCheckInOutModal
            title={"입실 처리"}
            onClose={() => setIsCheckinModal(false)}
            open={isCheckinModal}
            productSerialNum={selectHouseSerialNum}
          >
            <div>
              <div
                className="flex items-center justify-between py-2 cursor-pointer"
                onClick={() => setMoreOptionExpanded(!moreOptionExpanded)}
              >
                <span className="font-medium">추가 옵션</span>
                <IoIosArrowDown
                  className={`transition-transform ${moreOptionExpanded ? "rotate-180" : ""}`}
                />
              </div>
              {moreOptionExpanded && (
                <div className="flex flex-col gap-2">
                  {moreOptions.map((option) => (
                    <div
                      key={option.id}
                      className="flex items-center gap-2 cursor-pointer"
                      onClick={() => {
                        handleOptionChange(
                          option.value,
                          !selectedMoreOptions[option.value],
                        );
                      }}
                    >
                      <Checkbox
                        checked={selectedMoreOptions[option.value]}
                        onCheckedChange={(checked) => {
                          handleOptionChange(option.value, checked === true);
                        }}
                        className="mt-0.5"
                      />
                      <span className="text-sm text-neutral-700">
                        {option.display}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </HouseCheckInOutModal>

          <HouseCheckInOutModal
            title={"퇴실 처리"}
            onClose={() => setIsCheckoutModal(false)}
            open={isCheckoutModal}
            userData={selectCheckedUser}
            productSerialNum={selectHouseSerialNum}
          >
            <div>
              <Text variant="label" className="text-md mb-2">
                사용 내역
              </Text>
              <div className="w-full border-t border-neutral-200 pt-2">
                {usageDetails.map((detail, index) => (
                  <div key={index} className="flex justify-between py-2">
                    <Text className="text-neutral-400">{detail.label}</Text>
                    <Text>{detail.value}</Text>
                  </div>
                ))}

                <div className="flex justify-between py-2 mt-2">
                  <Text className="font-bold text-lg">최종금액</Text>
                  <Text className="font-bold text-lg">{totalAmount}</Text>
                </div>
              </div>
            </div>
          </HouseCheckInOutModal>
        </>
      )}

      <HouseDetailModal
        open={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        houseId={"1234"}
      />
    </div>
  );
};

export default HouseManage;
