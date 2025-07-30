import * as React from "react";
import { ReactNode } from "react";
import { AiFillHeart } from "react-icons/ai";
import { Button, Card, CardContent, Paws, Text } from "@repo/ui";
import ImageCard from "@/components/common/card/ImageCard.tsx";
import { GENDER_ENUM } from "@repo/api";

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
        <Text size={"xs"}>{label}</Text>
      </div>

      {button ?? (
        <div className="flex items-center gap-0.5">
          <Text variant={"secondary"} size={"xs"}>
            {value || "- "}
          </Text>
          {unit && <span className="text-xs">{unit}</span>}
        </div>
      )}
    </div>
  );
}

const parsedGender = (gender: GENDER_ENUM) => {
  switch (gender) {
    case GENDER_ENUM.MALE:
      return "수컷";
    case GENDER_ENUM.FEMALE:
      return "암컷";
    case GENDER_ENUM.NEUTERED:
      return "중성";
    case GENDER_ENUM.UNKNOWN:
      return "알수없음";
  }
};

interface PetCardProps {
  name: string;
  race: string;
  gender: GENDER_ENUM;
  image?: string;
  id: string;
  buttonTitle: ReactNode;
  onClickBtn: () => void;
}

const PetCard = ({
  name,
  id,
  race,
  image,
  gender,
  buttonTitle,
  onClickBtn,
}: PetCardProps) => {
  return (
    <Card className="bg-blue-50 w-full border-none" key={id}>
      <CardContent className="p-4">
        <div className="flex items-center justify-start gap-3">
          {/* 이미지 섹션 */}
          <ImageCard image={image} title={name} />

          {/* 정보 섹션 */}
          <div className="flex flex-1 grow flex-col justify-center gap-2">
            <InfoRow
              label="종류"
              value={race}
              icon={
                <Paws width={24} height={24} className="text-neutral-400" />
              }
            />

            <InfoRow
              label="성별"
              value={parsedGender(gender)}
              icon={
                <AiFillHeart
                  width={24}
                  height={24}
                  className="text-neutral-400"
                />
              }
            />

            <Button variant={"outline"} size={"sm"} onClick={onClickBtn}>
              {buttonTitle}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PetCard;
