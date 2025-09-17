import React from "react";

type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl";

type AvatarProps = {
  /** 아바타 이미지 URL */
  image?: string;
  /** 아바타 하단에 표시될 제목 */
  title?: string;
  /** 아바타 크기 */
  size?: AvatarSize;
  /** 제목 스타일 커스텀 클래스 */
  titleClassName?: string;
  /** 이미지 스타일 커스텀 클래스 */
  imageClassName?: string;
  /** 추가 요소 */
  additionalEl?: React.ReactNode;
  /** 기본 아이콘/텍스트 (이미지가 없을 때 표시) */
  fallback?: string;
};

/**
 * Avatar 컴포넌트 - 원형 아바타 이미지와 제목을 표시합니다.
 * 크기별로 다양한 사이즈를 지원하며, 이미지가 없을 경우 fallback을 표시합니다.
 */
const Avatar: React.FC<AvatarProps> = ({
  image,
  title,
  size = "md",
  titleClassName = "",
  imageClassName = "",
  additionalEl,
  fallback,
}) => {
  // 크기별 스타일 정의
  const sizeStyles = {
    xs: {
      container: "w-12 h-12",
      image: "w-12 h-12",
      title: "text-xs mt-1",
      fallback: "text-xs",
    },
    sm: {
      container: "w-16 h-16",
      image: "w-16 h-16",
      title: "text-sm mt-1.5",
      fallback: "text-sm",
    },
    md: {
      container: "w-20 h-20",
      image: "w-20 h-20",
      title: "text-sm mt-2",
      fallback: "text-base",
    },
    lg: {
      container: "w-24 h-24",
      image: "w-24 h-24",
      title: "text-base mt-2",
      fallback: "text-lg",
    },
    xl: {
      container: "w-32 h-32",
      image: "w-32 h-32",
      title: "text-lg mt-3",
      fallback: "text-xl",
    },
  };

  const currentSize = sizeStyles[size];

  return (
    <div className="flex flex-col items-center justify-center">
      {/* 아바타 이미지 컨테이너 */}
      <div
        className={`
          ${currentSize.container} 
          rounded-full 
          overflow-hidden 
          bg-gray-100 
          border-2 
          border-gray-200 
          flex 
          items-center 
          justify-center
          ${imageClassName}
        `}
      >
        {image ? (
          <img
            src={image}
            alt={title || "Avatar"}
            className={`${currentSize.image} object-cover rounded-full`}
            onError={(e) => {
              // 이미지 로드 실패시 fallback 표시
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <span
            className={`
              ${currentSize.fallback} 
              font-semibold 
              text-gray-500 
              select-none
            `}
          >
            {fallback || title?.charAt(0)?.toUpperCase() || "?"}
          </span>
        )}
      </div>

      {/* 제목 */}
      {title && (
        <p
          className={`
            ${currentSize.title} 
            font-medium 
            text-gray-700 
            text-center 
            max-w-full 
            truncate
            ${titleClassName}
          `}
        >
          {title}
        </p>
      )}

      {/* 추가 요소 */}
      {additionalEl}
    </div>
  );
};

export default Avatar;
