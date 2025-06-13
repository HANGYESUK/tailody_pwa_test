import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { IoCheckbox } from "react-icons/io5";
import { HiOutlineCheck } from "react-icons/hi2";
import { cn } from "../../lib/utils";
import { Skeleton } from "./skeleton";

interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  label?: string;
  iconType?: "filled" | "outline";
  checkBoxPosition?: "right" | "left";
  /**
   * 로딩 상태 표시 여부
   */
  isLoading?: boolean;
  /**
   * 스켈레톤 컴포넌트에 전달할 props
   */
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
}

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(
  (
    {
      className,
      label,
      id,
      iconType = "filled",
      checkBoxPosition = "right",
      isLoading = false,
      skeletonProps,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const checkboxId = id || generatedId;
    const Icon = iconType === "filled" ? IoCheckbox : HiOutlineCheck;

    // 로딩 상태일 때 스켈레톤 렌더링
    if (isLoading) {
      return (
        <div
          className={cn(
            "flex h-6 items-center gap-2",
            checkBoxPosition === "left" ? "flex-row-reverse" : "flex-row",
          )}
        >
          <Skeleton
            className={cn("h-6 w-6 rounded", skeletonProps?.className)}
            {...skeletonProps}
          />
          {label && (
            <Skeleton
              className={cn("h-4 w-24 rounded", skeletonProps?.className)}
              {...skeletonProps}
            />
          )}
        </div>
      );
    }

    return (
      <div
        className={cn(
          "flex h-6 items-center gap-2",
          checkBoxPosition === "left" ? "flex-row-reverse" : "flex-row",
        )}
      >
        <CheckboxPrimitive.Root
          ref={ref}
          id={checkboxId}
          className={cn(
            "group relative h-6 w-6 shrink-0 transition-all",
            "focus-visible:outline-none",
            "disabled:cursor-default disabled:opacity-50",
            className,
          )}
          {...props}
        >
          <Icon
            className={cn(
              "h-6 w-6",
              "text-muted-foreground",
              "transition-all group-data-[state=checked]:text-primary",
              className,
            )}
          />
        </CheckboxPrimitive.Root>

        {label && (
          <label
            htmlFor={checkboxId}
            className="cursor-pointer text-center text-base font-medium text-foreground"
          >
            {label}
          </label>
        )}
      </div>
    );
  },
);

// 개발자 도구에서 컴포넌트 식별을 위한 displayName 설정
Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export { Checkbox };
export type { CheckboxProps };
