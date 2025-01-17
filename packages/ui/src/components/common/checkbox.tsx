"use client";

import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { IoCheckbox } from "react-icons/io5";
import { HiOutlineCheck } from "react-icons/hi2";
import { cn } from "../../lib/utils";

interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  label?: string;
  iconType?: "filled" | "outline";
  checkBoxPosition?: "right" | "left";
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
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const checkboxId = id || generatedId;
    const Icon = iconType === "filled" ? IoCheckbox : HiOutlineCheck;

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
              "text-neutral-200",
              "transition-all group-data-[state=checked]:text-brand-500",
              className,
            )}
          />
        </CheckboxPrimitive.Root>

        {label && (
          <label
            htmlFor={checkboxId}
            className="cursor-pointer text-center text-base font-medium"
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
