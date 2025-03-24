import * as React from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { FiChevronDown } from "react-icons/fi";
import { cn } from "../../lib/utils";
import { Skeleton } from "./skeleton";

const SelectOrigin = SelectPrimitive.Root;
const SelectGroup = SelectPrimitive.Group;
const SelectValue = SelectPrimitive.Value;

type Size = "sm" | "md" | "lg";

const sizeStyles: Record<Size, string> = {
  sm: "h-8",
  md: "h-12",
  lg: "h-16",
};

const SelectTrigger = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger> & {
    size?: Size;
    isLoading?: boolean;
    skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
  }
>(
  (
    {
      className,
      children,
      size = "md",
      isLoading = false,
      skeletonProps,
      ...props
    },
    ref,
  ) => {
    // 로딩 상태일 때 스켈레톤 렌더링
    if (isLoading) {
      return (
        <Skeleton
          className={cn(
            "w-full rounded-xl",
            sizeStyles[size],
            skeletonProps?.className,
          )}
          {...skeletonProps}
        />
      );
    }

    return (
      <SelectPrimitive.Trigger
        ref={ref}
        className={cn(
          "w-full px-3 py-2",
          sizeStyles[size],
          "bg-white rounded-xl",
          "border border-gray-100",
          "focus:outline-none focus:ring-0",
          "flex items-center justify-between",
          "text-sm font-medium",
          "disabled:cursor-default disabled:opacity-50",
          "group",
          "[&>span]:truncate [&>span]:flex-1 [&>span]:text-left [&>span]:text-neutral-200",
          className,
        )}
        {...props}
      >
        {children}
        <SelectPrimitive.Icon asChild>
          <FiChevronDown
            className={cn(
              "h-6 w-6 text-neutral-400 transition-transform",
              "group-data-[state=open]:rotate-180",
              "shrink-0 ml-2",
            )}
          />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
    );
  },
);

SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;

const SelectContent = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>
>(({ className, children, position = "popper", ...props }, ref) => (
  <SelectPrimitive.Portal>
    <SelectPrimitive.Content
      ref={ref}
      className={cn(
        "relative z-50 min-w-[8rem] overflow-hidden",
        "bg-white rounded-xl",
        "border border-neutral-100",
        "shadow-md",
        position === "popper" &&
          "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className,
      )}
      position={position}
      {...props}
    >
      <SelectPrimitive.Viewport
        className={cn(
          "p-1",
          position === "popper" &&
            "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]",
          "max-h-[240px] overflow-y-auto",
        )}
      >
        {children}
      </SelectPrimitive.Viewport>
    </SelectPrimitive.Content>
  </SelectPrimitive.Portal>
));
SelectContent.displayName = SelectPrimitive.Content.displayName;

const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
>(({ className, children, ...props }, ref) => (
  <SelectPrimitive.Item
    ref={ref}
    className={cn(
      "relative flex w-full cursor-pointer select-none items-center",
      "py-2.5 px-3",
      "text-sm font-medium text-neutral-400",
      "focus:bg-neutral-50 focus:text-neutral-400",
      "data-[state=checked]:bg-white",
      "data-[state=checked]:text-gray-900",
      "outline-none",
      className,
    )}
    {...props}
  >
    <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
));
SelectItem.displayName = SelectPrimitive.Item.displayName;

export type Option = {
  label: string;
  value: string;
};

interface SelectProps {
  placeholder?: string;
  options: Option[];
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  visibleItemCount?: number;
  className?: string;
  size?: Size;
  isLoading?: boolean;
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
}

function Select({
  placeholder,
  options,
  value,
  onValueChange,
  disabled,
  visibleItemCount = 6,
  className,
  size = "md",
  isLoading = false,
  skeletonProps,
}: SelectProps) {
  const itemHeight = 40;
  const maxHeight = visibleItemCount * itemHeight;

  // 로딩 상태일 때는 SelectTrigger만 스켈레톤으로 렌더링
  if (isLoading) {
    return (
      <SelectTrigger
        className={className}
        size={size}
        isLoading={true}
        skeletonProps={skeletonProps}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
    );
  }

  return (
    <SelectOrigin
      value={value}
      onValueChange={onValueChange}
      disabled={disabled}
    >
      <SelectTrigger className={className} size={size}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>

      <SelectContent style={{ maxHeight: `${maxHeight}px` }}>
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </SelectOrigin>
  );
}

export {
  Select,
  SelectOrigin,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectItem,
};

export type { SelectProps };
