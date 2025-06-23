// HousePets 컴포넌트 추가
import { useQuery } from "@tanstack/react-query";
import getPetList from "@/api/pets/getPetList.ts";
import { Button, Card, CardContent, Paws, Text } from "@repo/ui";
import { Link, useNavigate } from "react-router-dom";
import ImageCard from "@/components/common/ImageCard.tsx";
import { AiFillHeart } from "react-icons/ai";
import * as React from "react";

interface HousePetsProps {
  houseId: string;
}

type InfoRowProps = {
  label: string;
  value?: number | string;
  unit?: string;
  icon?: React.ReactNode;
  button?: React.ReactNode;
};

function InfoRow({ label, value, unit, icon, button }: InfoRowProps) {
  const content = (
    <div className="flex h-[46px] items-center justify-between rounded-xl border border-neutral-50 bg-white px-3 py-2">
      <div className="flex items-center gap-2">
        {icon}
        <Text className={"flex-1"}>{label}</Text>
      </div>

      {button ?? (
        <div className="flex items-center gap-0.5">
          <Text variant={"secondary"} size={"sm"}>
            {value || "- "}
          </Text>
          {unit && <span className="text-xs">{unit}</span>}
        </div>
      )}
    </div>
  );

  return content;
}

const HousePets = ({ houseId }: HousePetsProps) => {
  // 특정 하우스 ID에 해당하는 반려동물 목록 가져오기
  const { data: petList, isLoading: isHouseLoading } = useQuery({
    queryKey: ["getPetList", houseId],
    queryFn: () => getPetList({ queryParams: { houseId } }),
    enabled: !!houseId, // houseId가 유효할 때만 쿼리 실행
  });

  const navigate = useNavigate();

  if (!petList?.data || petList.data.length === 0) {
    return (
      <Card className="w-full mb-4" isLoading={isHouseLoading}>
        <CardContent className="p-4 text-center flex flex-col gap-2">
          <Text className="text-neutral-500">등록된 반려동물이 없습니다.</Text>
          <Button
            className={"mt-6"}
            onClick={() => navigate(`/houses-manage/detail?id=${houseId}`)}
          >
            등록하기
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full mb-6">
      <div className="flex flex-col gap-4">
        {petList.data.map((pet) => (
          <Card className="bg-neutral-50 w-full" isLoading={isHouseLoading}>
            <CardContent className="p-4">
              <div className="flex h-[156px] items-center justify-start gap-3">
                {/* 이미지 섹션 */}
                <ImageCard
                  imageClassName="w-[115px] h-[115px]"
                  image={pet.profileImageUrl}
                  title={pet.name}
                />

                {/* 정보 섹션 */}
                <div className="flex grow flex-col justify-center gap-2">
                  <InfoRow
                    label="종류"
                    value={pet.breed.type}
                    icon={
                      <Paws
                        width={20}
                        height={20}
                        className="text-neutral-400"
                      />
                    }
                  />

                  <InfoRow
                    label="성별"
                    value={pet.gender}
                    icon={
                      <AiFillHeart
                        width={5}
                        height={5}
                        className="text-neutral-400"
                      />
                    }
                  />

                  <Link to={`/pets-manage/detail?id=${pet.id}`}>
                    <Button variant={"outline"} size={"sm"}>
                      상세보기
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default HousePets;
