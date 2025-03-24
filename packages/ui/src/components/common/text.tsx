import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "../../lib/utils";
import { Skeleton } from "./skeleton";

const sizeVariants = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
} as const;

// 사이즈별 스켈레톤 높이 매핑
const skeletonHeightBySize = {
  xs: "h-3",
  sm: "h-4",
  base: "h-5",
  lg: "h-6",
  xl: "h-7",
  "2xl": "h-8",
} as const;

// 사이즈별 스켈레톤 너비 매핑 (예시로 사용하는 기본값)
const skeletonWidthBySize = {
  xs: "w-16",
  sm: "w-24",
  base: "w-32",
  lg: "w-40",
  xl: "w-48",
  "2xl": "w-56",
} as const;

interface TextProps
  extends React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> {
  /**
   * 라벨의 종류를 지정합니다.
   * - default: 기본 텍스트 스타일
   * - Text: 제목 스타일 (h1, xl size, bold)
   * - secondary: 보조 텍스트 스타일
   */
  variant?: "default" | "label" | "secondary";
  /**
   * 텍스트의 크기를 지정합니다.
   */
  size?: keyof typeof sizeVariants;
  /**
   * 굵은 텍스트 여부를 지정합니다.
   */
  bold?: boolean;
  /**
   * HTML 태그를 지정합니다. (기본값: span)
   */
  as?: "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "label";
  /**
   * 로딩 상태를 표시합니다.
   */
  isLoading?: boolean;
  /**
   * 스켈레톤 컴포넌트에 전달할 props입니다.
   */
  skeletonProps?: React.HTMLAttributes<HTMLDivElement> & {
    /**
     * 스켈레톤의 너비를 설정합니다. false인 경우 너비가 지정되지 않습니다.
     */
    useDefaultWidth?: boolean;
  };
}

const Text = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  TextProps
>(
  (
    {
      className,
      variant = "default",
      size: propSize,
      bold: propBold,
      as: propAs,
      isLoading = false,
      skeletonProps,
      children,
      ...props
    },
    ref,
  ) => {
    // variant가 Text일 때의 기본값 설정
    const size = variant === "label" ? "xl" : (propSize ?? "base");
    const bold = variant === "label" ? true : (propBold ?? false);
    const as = variant === "label" ? "h1" : (propAs ?? "span");
    const Component = as;

    // useDefaultWidth의 기본값은 true
    const useDefaultWidth = skeletonProps?.useDefaultWidth !== false;

    // 로딩 상태일 때 스켈레톤 렌더링
    if (isLoading) {
      return (
        <Skeleton
          className={cn(
            skeletonHeightBySize[size],
            useDefaultWidth && skeletonWidthBySize[size],
            className,
            skeletonProps?.className,
          )}
          {...skeletonProps}
        />
      );
    }

    // 기본 스타일 정의
    const baseStyles = {
      default: "text-gray-900",
      label: "text-gray-900",
      secondary: "text-gray-500",
    };

    // 굵기 스타일 정의
    const weightStyles = bold ? "font-bold" : "font-normal";

    return (
      <LabelPrimitive.Root
        ref={ref}
        className={cn(
          baseStyles[variant],
          sizeVariants[size],
          weightStyles,
          "leading-normal",
          className,
        )}
        {...props}
        asChild
      >
        <Component>{children}</Component>
      </LabelPrimitive.Root>
    );
  },
);

Text.displayName = LabelPrimitive.Root.displayName;

export { Text };
export type { TextProps };
