import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "outline-none w-full flex items-center justify-center whitespace-nowrap rounded-xl text-base font-semibold [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-brand-700 disabled:bg-neutral-50 disabled:text-neutral-200 disabled:cursor-default",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 disabled:bg-neutral-50 disabled:text-neutral-200 disabled:cursor-default",
        outline:
          "border border-input text-primary bg-background shadow-sm hover:bg-accent hover:text-accent-foreground disabled:bg-neutral-50 disabled:text-neutral-200 disabled:border-none disabled:cursor-default",
        ghost:
          "text-accent-foreground/70 hover:bg-primary/10 hover:text-neutral-400 disabled:text-neutral-200 disabled:cursor-default",
        link: "text-primary underline-offset-4 hover:underline disabled:text-neutral-200 disabled:cursor-default",
        secondary:
          "bg-neutral-50 text-neutral-400 disabled:bg-neutral-50 disabled:text-neutral-200 disabled:cursor-default",
      },
      size: {
        xl: "h-16 px-8 text-lg",
        lg: "h-14 px-6 text-base",
        md: "h-12 px-4 py-2",
        sm: "h-11 px-4 py-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  hasShadow?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      hasShadow,
      className,
      variant,
      size,
      asChild = false,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        style={{
          boxShadow: hasShadow
            ? "0px 4px 12px 0px rgba(0, 0, 0, 0.40)"
            : "inherit",
        }}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
