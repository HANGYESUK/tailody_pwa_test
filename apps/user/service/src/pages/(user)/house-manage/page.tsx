import { Button, Card, Select, Text } from "@repo/ui";
import useHeaderUpdate from "@/hook/useHeaderUpdate";
import { useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import HouseCard from "@/pages/(user)/house-manage/components/HouseCard.tsx";
import { useQuery } from "@tanstack/react-query";
import getNodeList from "@/api/nodes/getNodeList.ts";
import PetCard from "@/pages/(user)/pet-manage/components/PetCard.tsx";

const SKELETON_ARR = [0, 1, 2, 3, 4, 5];

export default function HouseManage() {
  const navigate = useNavigate();

  const [selectedHouse, setSelectedHouse] = useState("");
  const [selectedSize, setSelectedSize] = useState("");

  useHeaderUpdate({
    showBack: false,
    title: "하우스 관리",
    handleBack: () => navigate(-1),
  });

  const { data: nodeList, isLoading } = useQuery({
    queryKey: ["getNodeList"],
    queryFn: getNodeList,
  });

  const houseOptions = [
    {
      label: "뮤트 프리미엄",
      value: "PREMIUM",
    },
    {
      label: "뮤트 스퀘어",
      value: "SQUARE",
    },
  ];

  const sizeOptions = [
    {
      label: "소형",
      value: "SM",
    },
    {
      label: "중형",
      value: "MD",
    },
    {
      label: "대형",
      value: "LG",
    },
    {
      label: "커스텀",
      value: "CUSTOM",
    },
  ];

  // 선택된 필터에 따라 하우스 목록 필터링
  const filteredHouses = useMemo(() => {
    if (!nodeList?.data) return [];

    return nodeList.data.filter((node) => {
      // 필터가 선택되지 않았다면 모든 하우스 표시
      const houseTypeMatch =
        !selectedHouse || node.house.productType === selectedHouse;
      const houseSizeMatch =
        !selectedSize || node.house.productSize === selectedSize;

      // 두 조건 모두 만족해야 함
      return houseTypeMatch && houseSizeMatch;
    });
  }, [nodeList?.data, selectedHouse, selectedSize]);

  // 필터 초기화 함수
  const resetFilters = () => {
    setSelectedHouse("");
    setSelectedSize("");
  };

  const onRegisterHouse = () => {
    const token = localStorage.getItem("token");

    if (token) {
      //@ts-ignore
      window?.ReactNativeWebView?.postMessage(
        JSON.stringify({
          type: "IOT_CONNECTION",
          data: {
            message: `token=${token}`,
            timestamp: new Date().toISOString(),
          },
        }),
      );
    }
  };

  return (
    <article className="flex w-full flex-1 flex-col items-center justify-between">
      <section className="flex w-full flex-col gap-6 self-stretch">
        <div className="flex flex-col gap-2">
          <div className="flex w-full items-center justify-between gap-2">
            <Select
              options={houseOptions}
              value={selectedHouse}
              onValueChange={setSelectedHouse}
              placeholder={"하우스"}
              className="flex-1"
              isLoading={isLoading}
            />
            <Select
              options={sizeOptions}
              value={selectedSize}
              onValueChange={setSelectedSize}
              placeholder={"사이즈"}
              disabled={selectedHouse === ""}
              className="flex-1"
              isLoading={isLoading}
            />
            <Button
              className={"w-100 p-0 font-bold"}
              variant={"ghost"}
              type="button"
              onClick={
                selectedHouse || selectedSize ? resetFilters : onRegisterHouse
              }
            >
              {selectedHouse || selectedSize ? "초기화" : "추가"}
            </Button>
          </div>

          {/* 필터링된 하우스 목록 표시 */}
          <div
            className={`w-full max-w-full grid ${filteredHouses?.length > 0 ? "grid-cols-2" : "grid-cols-1"} gap-4 box-border mb-4 overflow-hidden`}
          >
            {isLoading ? (
              SKELETON_ARR.map((item) => (
                <Card key={item} className={"w-full"} isLoading={true} />
              ))
            ) : filteredHouses?.length > 0 ? (
              filteredHouses.map((item) => (
                <HouseCard
                  key={item.id}
                  nodeId={item.id}
                  displayName={item.house.displayName}
                />
              ))
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 grid-cols-2">
                <Text className="text-center text-neutral-500">
                  선택한 조건에 맞는 하우스가 없습니다.
                </Text>
              </div>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
