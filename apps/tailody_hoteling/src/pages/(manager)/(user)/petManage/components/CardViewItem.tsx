// ========================================
// CardViewItem 컴포넌트
// ========================================
import { ACTIVE_ENUM, Pet } from "@/pages/(manager)/(user)/petManage/type";
import { Badge, Text } from "@repo/ui";
import { formatDate } from "@/pages/(manager)/(user)/petManage/utils/formatDate.ts";
import * as React from "react";
import Avatar from "@/components/common/Avatar.tsx";
import { statusDisplay } from "@/pages/(manager)/(user)/petManage/utils/ststusDisplay.ts";
import { activeDisplay } from "@/pages/(manager)/(user)/petManage/utils/activeDisplay.ts";

interface CardViewItemProps {
  pet: Pet;
  onDetailClick: (pet: Pet) => void;
}

const CardViewItem: React.FC<CardViewItemProps> = ({ pet, onDetailClick }) => {
  return (
    <div
      className="flex-shrink-0 bg-white rounded-xl border border-gray-200 p-4 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={() => onDetailClick(pet)}
    >
      {/* 상단: 프로필 이미지, 이름, 상태 배지 */}
      <div className="flex items-start gap-3 mb-4">
        {/* 프로필 이미지 */}
        <Avatar
          size={"sm"}
          image="https://i.pinimg.com/736x/56/6e/4c/566e4c68de2c9f06596fd24c11b45d40.jpg"
        />

        <div className="flex flex-col items-center justify-start gap-2">
          {/* 상태 배지들 */}
          <div className="w-full flex gap-1 items-end justify-start">
            <Badge
              variant={"outline"}
              className={`text-xs font-medium border-none ${
                pet.active === ACTIVE_ENUM.USAGE
                  ? "bg-success-50 text-success-600"
                  : "bg-neutral-300 text-white"
              }`}
            >
              {activeDisplay(pet.active)}
            </Badge>
            {pet.status && (
              <Badge
                variant={"outline"}
                size="sm"
                className="border-none bg-blue-100 text-blue-600 text-xs font-medium"
              >
                {statusDisplay(pet.status)}
              </Badge>
            )}
          </div>
          {/* 이름과 품종 */}
          <div className="w-full flex-1 flex items-center justify-start gap-2 min-w-0">
            <div>
              <Text bold className="mb-1">
                {pet.name}
              </Text>
            </div>
            <div>
              <Text size={"xs"} className="text-gray-500">
                {pet.breed}
              </Text>
            </div>
          </div>
        </div>
      </div>

      {/* 기본정보 섹션 */}
      <div className={"text-left"}>
        <div className={"my-2"}>
          <Text bold className="text-gray-700">
            기본정보
          </Text>
        </div>

        <div className="space-y-1">
          {/* 생년월일 */}
          <div className="flex items-center">
            <Badge
              size="sm"
              className="bg-gray-100 text-gray-700 text-xs font-medium mr-2 min-w-16"
            >
              생년월일
            </Badge>
            <span className="text-xs text-gray-900">
              {pet.registrationDate}
            </span>
          </div>

          {/* 몸무게 */}
          <div className="flex items-center">
            <Badge
              size="sm"
              variant="outline"
              className="bg-gray-100 text-gray-700 text-xs font-medium mr-2 min-w-16"
            >
              몸무게
            </Badge>
            <span className="text-xs text-gray-900">{pet.weight}</span>
          </div>

          {/* 성별 */}
          <div className="flex items-center">
            <Badge
              size="sm"
              variant="outline"
              className="bg-gray-100 text-gray-700 text-xs font-medium mr-2 min-w-16"
            >
              성별
            </Badge>
            <span className="text-xs text-gray-900">
              {pet.sex === "M" ? "남아" : "여아"}
            </span>
          </div>

          {/* 보호자 이름 */}
          <div className="flex items-center">
            <Badge
              size="sm"
              variant="outline"
              className="bg-gray-100 text-gray-700 text-xs font-medium mr-2 min-w-16"
            >
              보호자 이름
            </Badge>
            <span className="text-xs text-gray-900">{pet.ownerName}</span>
          </div>

          {/* 보호자 연락번호 */}
          <div className="flex items-center">
            <Badge
              size="sm"
              variant="outline"
              className="bg-gray-100 text-gray-700 text-xs font-medium mr-2 min-w-16"
            >
              보호자 연락번호
            </Badge>
            <span className="text-xs text-gray-900">{pet.ownerPhone}</span>
          </div>

          <div className="flex items-center">
            <Badge
              size="sm"
              variant="outline"
              className="bg-gray-100 text-gray-700 text-xs font-medium mr-2 min-w-20"
            >
              최근 이용일자
            </Badge>
            <span className="text-xs text-gray-900">
              {pet.lastSeen ? formatDate(pet.lastSeen) : "-"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardViewItem;
