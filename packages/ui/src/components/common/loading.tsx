import React from "react";
import { Loader2, LoaderCircle, RotateCw } from "lucide-react";

type LoadingVariant = "default" | "circle" | "rotate";
type LoadingSizes = "sm" | "md" | "lg";
type LoadingColors = "primary" | "secondary" | "neutral" | "white";

interface LoadingProps {
  /**
   * 로딩 아이콘 스타일
   * @default 'default'
   */
  variant?: LoadingVariant;

  /**
   * 로딩 아이콘 크기
   * @default 'md'
   */
  size?: LoadingSizes;

  /**
   * 로딩 아이콘 색상
   * @default 'primary'
   */
  color?: LoadingColors;

  /**
   * 로딩 중 표시될 텍스트 (선택사항)
   */
  text?: string;

  /**
   * 전체 화면 로딩 여부
   * @default false
   */
  fullScreen?: boolean;

  /**
   * 추가 CSS 클래스
   */
  className?: string;
}

const LoadingComponent = ({
  variant = "default",
  size = "md",
  color = "primary",
  text,
  fullScreen = false,
  className = "",
}: LoadingProps) => {
  // 로딩 아이콘 크기 매핑
  const sizeMap = {
    sm: 16,
    md: 24,
    lg: 36,
  };

  // 색상 매핑
  const colorMap = {
    primary: "brand-700",
    secondary: "neutral-300",
    neutral: "neutral-100",
    white: "white",
  };

  // 현재 선택된 색상 클래스
  const colorClass = colorMap[color];

  // 아이콘 선택 - 각 아이콘에 직접 색상 클래스 적용
  const LoadingIcon = () => {
    switch (variant) {
      case "circle":
        return (
          <LoaderCircle
            size={sizeMap[size]}
            className={`animate-spin ${colorClass}`}
          />
        );
      case "rotate":
        return (
          <RotateCw
            size={sizeMap[size]}
            className={`animate-spin ${colorClass}`}
          />
        );
      default:
        return (
          <Loader2
            size={sizeMap[size]}
            className={`animate-spin ${colorClass}`}
          />
        );
    }
  };

  // 컨테이너 스타일 - 색상 클래스는 아이콘에 직접 적용하므로 여기서는 제거
  const containerClasses = `flex flex-col items-center justify-center ${
    fullScreen ? "fixed inset-0 bg-gray-900/50 z-50" : ""
  } ${className}`;

  return (
    <div className={containerClasses}>
      <LoadingIcon />
      {text && (
        <p
          className={`mt-2 ${color === "white" ? "text-white" : "text-gray-700"}`}
        >
          {text}
        </p>
      )}
    </div>
  );
};

export { LoadingComponent };
export type { LoadingProps };
