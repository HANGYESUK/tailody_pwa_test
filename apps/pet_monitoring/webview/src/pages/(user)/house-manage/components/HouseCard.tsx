import * as React from "react";
import { Button } from "@repo/ui";
import ImageCard from "@/components/common/ImageCard";
import { useNavigate } from "react-router-dom";

const PET_WITH_LINK = {
  name: "댕댕이",
  race: "포메라니안",
  gender: "중성",
  behavior: true,
  image: "/images/muteSquare.jpg",
  imageLink: "",
  stepsLink: "/pets-healthcare?tab=info",
  heartRateLink: "/pets-healthcare?tab=info",
  behaviorLink: "/pets-healthcare?tab=behavior",
} as const;

interface HouseCardProps extends React.HTMLProps<HTMLDivElement> {
  nodeId: number;
  image?: string;
  displayName: string;
  houseCardClassName?: string;
}

const HouseCard = ({
  houseCardClassName = "",
  nodeId,
  image,
  displayName,
  ...props
}: HouseCardProps) => {
  const data = PET_WITH_LINK;

  const navigate = useNavigate();

  return (
    <div
      className={`w-full`}
      style={{
        maxWidth: "none",
        ...(houseCardClassName && { className: houseCardClassName }),
        ...props,
      }}
    >
      <ImageCard
        imageClassName="w-full"
        image={image ? image : data.image}
        title={displayName}
        additionalEl={
          <Button
            onClick={() => navigate(`/houses-manage/detail?id=${nodeId}`)}
            className={"w-full"}
            size={"sm"}
          >
            상세보기
          </Button>
        }
      />
    </div>
  );
};

export default HouseCard;
