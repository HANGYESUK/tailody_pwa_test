import * as React from "react";
import { cn } from "../../lib/utils";
import { Skeleton } from "./skeleton";

type CardStatus = "error" | "success" | "warning";

type SkeletonPropsType = {
  height?: number | string;
  width?: number | string;
} & React.HTMLAttributes<HTMLDivElement>;

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  status?: CardStatus;
  isLoading?: boolean;
  skeletonProps?: SkeletonPropsType;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, status, isLoading = false, skeletonProps, ...props }, ref) => {
    // 스켈레톤 UI 렌더링
    if (isLoading) {
      return (
        <Skeleton
          className={cn(
            "rounded-lg min-h-[50px] w-full",
            skeletonProps?.className,
          )}
          style={{
            height: skeletonProps?.height,
            width: skeletonProps?.width,
            ...skeletonProps?.style,
          }}
          {...skeletonProps}
        />
      );
    }

    // 일반 Card 렌더링
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-lg border border-neutral-100 bg-card text-card-foreground shadow-sm",
          {
            "border-danger-500": status === "error",
            "border-success-500": status === "success",
            "border-warning-500": status === "warning",
          },
          className,
        )}
        {...props}
      />
    );
  },
);
Card.displayName = "Card";

interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  isLoading?: boolean;
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, isLoading = false, skeletonProps, ...props }, ref) => {
    if (isLoading) {
      return (
        <div className={cn("flex flex-col space-y-1.5 p-6", className)}>
          <Skeleton
            className={cn("h-8 w-1/3", skeletonProps?.className)}
            {...skeletonProps}
          />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn("flex flex-col space-y-1.5 p-6", className)}
        {...props}
      />
    );
  },
);
CardHeader.displayName = "CardHeader";

interface CardTitleProps extends React.HTMLAttributes<HTMLDivElement> {
  isLoading?: boolean;
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
}

const CardTitle = React.forwardRef<HTMLDivElement, CardTitleProps>(
  ({ className, isLoading = false, skeletonProps, ...props }, ref) => {
    if (isLoading) {
      return (
        <Skeleton
          className={cn("h-7 w-1/2", skeletonProps?.className)}
          {...skeletonProps}
        />
      );
    }

    return (
      <div
        ref={ref}
        className={cn(
          "text-2xl font-semibold leading-none tracking-tight",
          className,
        )}
        {...props}
      />
    );
  },
);
CardTitle.displayName = "CardTitle";

interface CardDescriptionProps extends React.HTMLAttributes<HTMLDivElement> {
  isLoading?: boolean;
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
}

const CardDescription = React.forwardRef<HTMLDivElement, CardDescriptionProps>(
  ({ className, isLoading = false, skeletonProps, ...props }, ref) => {
    if (isLoading) {
      return (
        <Skeleton
          className={cn("h-4 w-2/3 mt-2", skeletonProps?.className)}
          {...skeletonProps}
        />
      );
    }

    return (
      <div
        ref={ref}
        className={cn("text-sm text-muted-foreground", className)}
        {...props}
      />
    );
  },
);
CardDescription.displayName = "CardDescription";

interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {
  isLoading?: boolean;
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
}

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, isLoading = false, skeletonProps, ...props }, ref) => {
    if (isLoading) {
      return (
        <div className={cn("p-6 pt-0", className)}>
          <Skeleton
            className={cn("h-24 w-full", skeletonProps?.className)}
            {...skeletonProps}
          />
        </div>
      );
    }

    return <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />;
  },
);
CardContent.displayName = "CardContent";

interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  isLoading?: boolean;
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
}

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, isLoading = false, skeletonProps, ...props }, ref) => {
    if (isLoading) {
      return (
        <div className={cn("flex items-center p-6 pt-0", className)}>
          <Skeleton
            className={cn("h-10 w-1/3", skeletonProps?.className)}
            {...skeletonProps}
          />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn("flex items-center p-6 pt-0", className)}
        {...props}
      />
    );
  },
);
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
};

export type {
  CardStatus,
  CardProps,
  CardHeaderProps,
  CardTitleProps,
  CardDescriptionProps,
  CardContentProps,
  CardFooterProps,
};
