import * as React from "react";
import { AiFillHeart } from "react-icons/ai";
import { Button, Card, CardContent, Paws, Text } from "@repo/ui";
import ImageCard from "@/components/common/ImageCard";
import { Link, useNavigate } from "react-router-dom";
import { navigate } from "@storybook/addon-links";

const PET_WITH_LINK = {
  name: "-",
  race: "-",
  gender: "-",
  image: "/images/pomeranian.png",
} as const;

type InfoRowProps = {
  label: string;
  value?: number | string;
  unit?: string;
  icon?: React.ReactNode;
  button?: React.ReactNode;
};

function InfoRow({ label, value, unit, icon, button }: InfoRowProps) {
  return (
    <div className="flex h-[46px] items-center justify-between rounded-xl border border-neutral-50 bg-white px-3 py-2">
      <div className="flex items-center gap-0.5">
        {icon}
        <Text>{label}</Text>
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
}

interface PetCardProps {
  name: string;
  race: string;
  gender: string;
  image?: string;
  id: string;
}

const PetCard = ({ name, id, race, image, gender }: PetCardProps) => {
  const navigate = useNavigate();

  return (
    <Card className="bg-neutral-50 w-full" key={id}>
      <CardContent className="p-4">
        <div className="flex h-[156px] items-center justify-start gap-3">
          {/* 이미지 섹션 */}
          <ImageCard
            imageClassName="w-[115px] h-[115px]"
            image={image}
            title={name}
          />

          {/* 정보 섹션 */}
          <div className="flex grow flex-col justify-center gap-2">
            <InfoRow
              label="종류"
              value={race ? race : PET_WITH_LINK.race}
              icon={<Paws className="h-5 w-5 text-neutral-400" />}
            />

            <InfoRow
              label="성별"
              value={gender ? gender : PET_WITH_LINK.gender}
              icon={<AiFillHeart className="h-5 w-5 text-neutral-400" />}
            />

            <Button
              variant={"outline"}
              size={"sm"}
              onClick={() => navigate(`/pets-manage/detail?id=${id}`)}
            >
              상세보기
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PetCard;
