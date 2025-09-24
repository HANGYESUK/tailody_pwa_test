import React from "react";
import { Card, Button, Text, Badge, Input } from "@repo/ui";
import { MapPin } from "lucide-react";
import { Branch } from "../@types";
import { useForm } from "react-hook-form";

interface StepBranchSelectionProps {
  branches: Branch[];
  selectedBranch: string;
  onBranchSelect: (branchId: string) => void;
}

const StepBranchSelection: React.FC<StepBranchSelectionProps> = ({
  branches,
  selectedBranch,
  onBranchSelect,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm<{ location: string }>({
    mode: "onChange",
    defaultValues: {
      location: "",
    },
  });

  return (
    <div className="py-6 space-y-6 text-left">
      <div className="space-y-4">
        <Text variant="label" className="text-gray-900">
          지점을 선택해주세요.
        </Text>

        {/*TODO 주소기반 검색은 추후 지점이 늘어날 경우에 표기*/}
        {/*<div className="flex items-center gap-2 p-4 bg-primary-50 rounded-lg">*/}
        {/*  <MapPin className="w-5 h-5 text-orange-500" />*/}
        {/*  <div className="flex-1 flex flex-col">*/}
        {/*    <Text bold className=" text-primary">*/}
        {/*      현재 주소*/}
        {/*    </Text>*/}
        {/*    <Text className="text-sm text-gray-500">*/}
        {/*      서울특별시 강남구 테헤란로 123*/}
        {/*    </Text>*/}
        {/*  </div>*/}
        {/*</div>*/}

        <div className="flex justify-between items-center gap-2">
          <Input
            type="text"
            {...register("location", {
              required: "주소는 필수 입니다.",
              minLength: {
                value: 1,
                message: "주소는 최소 1자 이상이어야 합니다.",
              },
            })}
            className="w-full flex flex-1 h-12 px-3 border border-gray-100 rounded-xl focus:outline-none focus:ring-0"
            placeholder="주소를 입력하세요"
          />
          <div className={"w-1/6"}>
            <Button variant="outline" size="sm" className={"rounded-md"}>
              검색
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <Text className="text-xs text-gray-500">
          {branches.length}개 지점을 찾았습니다.
        </Text>

        {branches.map((branch) => (
          <Card
            key={branch.id}
            className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${selectedBranch === branch.id ? "border-2 border-primary" : ""}`}
            onClick={() => onBranchSelect(branch.id)}
            role="button"
            tabIndex={0}
            aria-label={`${branch.name} 선택`}
          >
            <div className="flex items-start justify-between mb-2">
              <Text bold>{branch.name}</Text>
              <Badge variant="light" shape={"square"}>
                {branch.distance}
              </Badge>
            </div>

            <div className="space-y-1 text-xs text-gray-500">
              <div className="flex justify-between">
                <Text size={"xs"} className="text-neutral-400 mb-2">
                  {branch.address}
                </Text>
              </div>
              <div className="flex justify-between">
                <Text size={"xs"} className="text-neutral-400 mb-2">
                  최대 허용 사이즈
                </Text>
                <Text size={"xs"} className="text-neutral-400 mb-2">
                  {branch.serviceType}
                </Text>
              </div>
              <div className="flex justify-between">
                <Text size={"xs"} className="text-neutral-400 mb-2">
                  운영시간
                </Text>
                <Text size={"xs"} className="text-neutral-400 mb-2">
                  {branch.operatingHours}
                </Text>
              </div>
              <div className="flex justify-between">
                <Text size={"xs"} className="text-neutral-400 mb-2">
                  보유 하우스
                </Text>
                <Text size={"xs"} className="text-neutral-400 mb-2">
                  {branch.rating}
                </Text>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StepBranchSelection;
