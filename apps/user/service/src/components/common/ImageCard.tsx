import Image from "next/image";
import React from "react";

import { StaticImageData } from "next/image";

import { Text } from "@repo/ui";

export type ImageType = string | StaticImageData;

type ImageCardProps = {
  image: ImageType;
  title?: string;
  titleClassName?: string;
  text?: string;
  imageClassName?: string;
  additionalEl?: React.ReactNode;
};

const ImageCard = ({
  image,
  title = "",
  titleClassName,
  text,
  imageClassName,
  additionalEl,
}: ImageCardProps) => {
  return (
    <section className=" p-2 bg-white rounded-xl border border-neutral-100 flex-col justify-start items-center gap-2 flex">
      <div className="w-full bg-[#f6f6f6] rounded-lg justify-center items-center flex">
        <Image
          src={image}
          width={115}
          height={115}
          alt={title}
          className={`"max-w-none", ${imageClassName}`}
        />
      </div>

      {title && (
        <Text
          variant={"label"}
          className={`"text-center text-sm font-semibold", ${titleClassName}`}
        >
          {title}
        </Text>
      )}

      {text && (
        <Text className="text-center text-[#bbbbbb] text-xs font-medium">
          {text}
        </Text>
      )}

      {additionalEl}
    </section>
  );
};

export default ImageCard;
