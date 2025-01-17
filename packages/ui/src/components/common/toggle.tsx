"use client";

import * as React from "react";
import * as TogglePrimitives from "@radix-ui/react-switch";
import { cn } from "../../lib/utils";

const Toggle = React.forwardRef<
  React.ElementRef<typeof TogglePrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof TogglePrimitives.Root>
>(({ className, ...props }, ref) => (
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
));
Toggle.displayName = TogglePrimitives.Root.displayName;

export { Toggle };
