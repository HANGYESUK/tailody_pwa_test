import * as React from "react";
import * as TogglePrimitives from "@radix-ui/react-switch";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Skeleton } from "./skeleton";

// Toggle variants 정의
const toggleVariants = cva(
  "relative flex shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:outline-none disabled:cursor-default disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "data-[state=checked]:bg-primary data-[state=unchecked]:bg-[#BCBCBC]",
        success:
          "data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-[#BCBCBC]",
        warning:
          "data-[state=checked]:bg-yellow-500 data-[state=unchecked]:bg-[#BCBCBC]",
        danger:
          "data-[state=checked]:bg-red-500 data-[state=unchecked]:bg-[#BCBCBC]",
        blue: "data-[state=checked]:bg-blue-500 data-[state=unchecked]:bg-[#BCBCBC]",
        custom: "",
      },
      size: {
        sm: "h-6 w-11",
        md: "h-8 w-14",
        lg: "h-10 w-[68px]",
        xl: "h-12 w-20",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "lg",
    },
  },
);

const toggleThumbVariants = cva(
  "pointer-events-none block rounded-full bg-background shadow-sm transition-transform",
  {
    variants: {
      size: {
        sm: "h-4 w-4 data-[state=checked]:translate-x-6 data-[state=unchecked]:translate-x-1",
        md: "h-6 w-6 data-[state=checked]:translate-x-7 data-[state=unchecked]:translate-x-1",
        lg: "h-8 w-8 data-[state=checked]:translate-x-[32px] data-[state=unchecked]:translate-x-1",
        xl: "h-10 w-10 data-[state=checked]:translate-x-9 data-[state=unchecked]:translate-x-1",
      },
    },
    defaultVariants: {
      size: "lg",
    },
  },
);

interface ToggleProps
  extends React.ComponentPropsWithoutRef<typeof TogglePrimitives.Root>,
    VariantProps<typeof toggleVariants> {
  /**
   * 로딩 상태 표시 여부
   */
  isLoading?: boolean;
  /**
   * 스켈레톤 컴포넌트에 전달할 props
   */
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
  /**
   * 체크 상태일 때 표시할 아이콘
   */
  checkedIcon?: React.ReactNode;
  /**
   * 체크되지 않은 상태일 때 표시할 아이콘
   */
  uncheckedIcon?: React.ReactNode;
  /**
   * 커스텀 체크 상태 색상 (variant="custom"일 때 사용)
   */
  checkedColor?: string;
  /**
   * 커스텀 체크되지 않은 상태 색상 (variant="custom"일 때 사용)
   */
  uncheckedColor?: string;
  /**
   * 썸 커스텀 색상
   */
  thumbColor?: string;
}

const Toggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitives.Root>,
  ToggleProps
>(
  (
    {
      className,
      variant,
      size,
      isLoading = false,
      skeletonProps,
      checkedIcon,
      uncheckedIcon,
      checkedColor,
      uncheckedColor,
      thumbColor,
      style,
      ...props
    },
    ref,
  ) => {
    // 로딩 상태일 때 스켈레톤 렌더링
    if (isLoading) {
      const skeletonSize = {
        sm: "h-6 w-11",
        md: "h-8 w-14",
        lg: "h-10 w-[68px]",
        xl: "h-12 w-20",
      };

      return (
        <Skeleton
          className={cn(
            "rounded-full",
            skeletonSize[size || "lg"],
            skeletonProps?.className,
          )}
          {...skeletonProps}
        />
      );
    }

    // 커스텀 스타일 생성
    const customStyle = {
      ...style,
      ...(variant === "custom" && {
        "--checked-bg": checkedColor,
        "--unchecked-bg": uncheckedColor || "#f1f5f9",
      }),
    } as React.CSSProperties & {
      "--checked-bg"?: string;
      "--unchecked-bg"?: string;
    };

    return (
      <TogglePrimitives.Root
        className={cn(
          toggleVariants({ variant, size }),
          "rounded-[100px]",
          variant === "custom" && [
            "[&[data-state=checked]]:bg-[var(--checked-bg)]",
            "[&[data-state=unchecked]]:bg-[var(--unchecked-bg)]",
          ],
          className,
        )}
        style={customStyle}
        {...props}
        ref={ref}
      >
        <TogglePrimitives.Thumb
          className={cn(
            toggleThumbVariants({ size }),
            "flex items-center justify-center rounded-[100px]",
            thumbColor && `bg-[${thumbColor}]`,
          )}
          style={thumbColor ? { backgroundColor: thumbColor } : undefined}
        >
          {/* 아이콘 렌더링 */}
          <span
            className="[&[data-state=checked]]:block [&[data-state=unchecked]]:hidden"
            data-state={props.checked ? "checked" : "unchecked"}
          >
            {checkedIcon}
          </span>
          <span
            className="[&[data-state=checked]]:hidden [&[data-state=unchecked]]:block"
            data-state={props.checked ? "checked" : "unchecked"}
          >
            {uncheckedIcon}
          </span>
        </TogglePrimitives.Thumb>
      </TogglePrimitives.Root>
    );
  },
);
Toggle.displayName = TogglePrimitives.Root.displayName;

export { Toggle, toggleVariants };
export type { ToggleProps };
