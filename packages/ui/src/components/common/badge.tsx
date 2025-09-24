import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Skeleton } from "./skeleton";

const badgeVariants = cva(
  "inline-flex items-center border font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground hover:bg-primary hover:text-white",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-primary",
        light: "border-transparent bg-primary-50 text-primary",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-2.5 py-0.5 text-xs",
        lg: "px-3 py-1 text-sm",
        xl: "px-4 py-1.5 text-sm",
      },
      shape: {
        rounded: "rounded-full",
        square: "rounded-md",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      shape: "rounded",
    },
  },
);

type BadgeStatus = "success" | "warning" | "error";

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  status?: BadgeStatus;
  isLoading?: boolean;
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
}

function Badge({
  className,
  variant,
  size,
  shape,
  status,
  isLoading = false,
  skeletonProps,
  children,
  ...props
}: BadgeProps) {
  // 스켈레톤 UI 렌더링
  if (isLoading) {
    const skeletonSizeClasses = {
      sm: "px-1 py-1 min-w-12",
      md: "px-1 py-2 min-w-20",
      lg: "px-2 py-2 min-w-24",
      xl: "px-2 py-3 min-w-28",
    };

    const skeletonShapeClass =
      shape === "square" ? "rounded-md" : "rounded-full";

    return (
      <Skeleton
        className={cn(
          skeletonShapeClass,
          skeletonSizeClasses[size || "md"],
          skeletonProps?.className,
        )}
        {...skeletonProps}
      />
    );
  }

  // 일반 Badge 렌더링
  return (
    <div
      className={cn(
        badgeVariants({ variant, size, shape }),
        {
          "bg-danger-500": status === "error",
          "bg-success-500": status === "success",
          "bg-warning-400": status === "warning",
        },
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export { Badge, badgeVariants };
