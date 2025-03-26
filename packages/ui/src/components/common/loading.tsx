import React from "react";
import { Loader2, LoaderCircle, RotateCw } from "lucide-react";

type LoadingVariant = "default" | "circle" | "rotate";
type LoadingSizes = "sm" | "md" | "lg";
type LoadingColors = "primary" | "secondary" | "neutral" | "white";

export interface LoadingProps {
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

const Loading = ({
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
    primary: "text-blue-500",
    secondary: "text-purple-500",
    neutral: "text-gray-500",
    white: "text-white",
  };

  // 아이콘 선택
  const LoadingIcon = () => {
    switch (variant) {
      case "circle":
        return <LoaderCircle size={sizeMap[size]} className="animate-spin" />;
      case "rotate":
        return <RotateCw size={sizeMap[size]} className="animate-spin" />;
      default:
        return <Loader2 size={sizeMap[size]} className="animate-spin" />;
    }
  };

  // 컨테이너 스타일
  const containerClasses = `flex flex-col items-center justify-center ${colorMap[color]} ${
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

export default Loading;
