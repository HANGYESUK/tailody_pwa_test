import * as React from "react";
import * as TogglePrimitives from "@radix-ui/react-switch";
import { cn } from "../../lib/utils";
import { Skeleton } from "./skeleton";

interface ToggleProps
  extends React.ComponentPropsWithoutRef<typeof TogglePrimitives.Root> {
  /**
   * 로딩 상태 표시 여부
   */
  isLoading?: boolean;
  /**
   * 스켈레톤 컴포넌트에 전달할 props
   */
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
}

const Toggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitives.Root>,
  ToggleProps
>(({ className, isLoading = false, skeletonProps, ...props }, ref) => {
  // 로딩 상태일 때 스켈레톤 렌더링
  if (isLoading) {
    return (
      <Skeleton
        className={cn(
          "h-10 w-[68px] rounded-[100px]",
          skeletonProps?.className,
        )}
        {...skeletonProps}
      />
    );
  }

  return (
    <TogglePrimitives.Root
      className={cn(
        "relative flex h-10 w-[68px] shrink-0 cursor-pointer items-center rounded-[100px] transition-colors",
        "data-[state=checked]:bg-brand-500 data-[state=unchecked]:bg-neutral-200", // #653ffe, #bcbcbc
        "focus-visible:outline-none",
        "disabled:cursor-default disabled:opacity-50",
        className,
      )}
      {...props}
      ref={ref}
    >
      <TogglePrimitives.Thumb
        className={cn(
          "pointer-events-none block h-8 w-8 rounded-[100px] bg-white shadow-sm transition-transform",
          "data-[state=checked]:translate-x-[32px] data-[state=unchecked]:translate-x-1",
        )}
      />
    </TogglePrimitives.Root>
  );
});
Toggle.displayName = TogglePrimitives.Root.displayName;

export { Toggle };
export type { ToggleProps };
