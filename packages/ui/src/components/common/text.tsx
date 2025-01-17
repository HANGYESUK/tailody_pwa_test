"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cn } from "../../lib/utils";

const sizeVariants = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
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
      ...props
    },
    ref,
  ) => {
    // variant가 Text일 때의 기본값 설정
    const size = variant === "label" ? "xl" : (propSize ?? "base");
    const bold = variant === "label" ? true : (propBold ?? false);
    const as = variant === "label" ? "h1" : (propAs ?? "span");
    const Component = as;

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
        <Component>{props.children}</Component>
      </LabelPrimitive.Root>
    );
  },
);

Text.displayName = LabelPrimitive.Root.displayName;

export { Text };
export type { TextProps };
