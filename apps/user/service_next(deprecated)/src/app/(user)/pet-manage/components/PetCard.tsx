import * as React from "react";
import Link from "next/link";
import { AiFillHeart } from "react-icons/ai";
import { Button, Card, CardContent, Paws, Text } from "@repo/ui";
import ImageCard from "@/components/common/ImageCard";

const PET_WITH_LINK = {
  name: "댕댕이",
  race: "골든 리트리버",
  gender: "중성",
  behavior: true,
  image: "/images/pomeranian.png",
  imageLink: "",
  stepsLink: "/pets-healthcare?tab=info",
  heartRateLink: "/pets-healthcare?tab=info",
  behaviorLink: "/pets-healthcare?tab=behavior",
} as const;

type InfoRowProps = {
  label: string;
  value?: number | string;
  unit?: string;
  icon?: React.ReactNode;
  button?: React.ReactNode;
  href?: string;
};

function InfoRow({ label, value, unit, icon, button, href }: InfoRowProps) {
  const content = (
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

  if (href) {
    return (
      <Link href={href} className="contents">
        {content}
      </Link>
    );
  }

  return content;
}

const PetCard = () => {
  const data = PET_WITH_LINK;

  return (
    <Card className="bg-neutral-50">
      <CardContent className="p-4">
        <div className="flex h-[156px] items-center justify-start gap-3">
          {/* 이미지 섹션 */}
          <Link href={data.imageLink}>
            <ImageCard
              imageClassName="w-[115px] h-[115px]"
              image={data.image}
              title={data.name}
            />
          </Link>

          {/* 정보 섹션 */}
          <div className="flex grow flex-col justify-center gap-2">
            <InfoRow
              label="종류"
              value={data.race}
              icon={<Paws className="h-5 w-5 text-neutral-400" />}
              href={data.stepsLink}
            />

            <InfoRow
              label="성별"
              value={data.gender}
              icon={<AiFillHeart className="h-5 w-5 text-neutral-400" />}
              href={data.heartRateLink}
            />

            <Link href={"/pet-manage/detail?id=123"}>
              <Button variant={"outline"} size={"sm"}>
                상세보기
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PetCard;
