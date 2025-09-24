import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { Skeleton } from "./skeleton";
import { Loader2 } from "lucide-react";

const buttonVariants = cva(
  "outline-none w-full flex items-center justify-center whitespace-nowrap rounded-xl text-base font-semibold [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-default",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-default",
        outline:
          "border border-primary text-primary bg-background shadow-sm hover:bg-accent disabled:bg-muted disabled:text-muted-foreground disabled:border-muted disabled:cursor-default",
        ghost:
          "text-foreground hover:bg-accent hover:text-accent-foreground disabled:text-muted-foreground disabled:cursor-default",
        link: "text-primary underline underline-offset-4 hover:underline disabled:text-muted-foreground disabled:cursor-default",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-default",
        light:
          "bg-primary-50 text-primary font-bold hover:bg-primary-100 disabled:bg-muted disabled:text-muted-foreground disabled:cursor-default",
      },
      size: {
        xs: "h-8 px-3 text-sm", // 새로 추가된 xs 사이즈
        sm: "h-11 px-4 py-2",
        md: "h-12 px-4 py-2",
        lg: "h-14 px-6 text-base",
        xl: "h-16 px-8 text-lg",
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
  /**
   * 로딩 상태 - skeleton UI가 표시됨 (렌더링 중)
   */
  isLoading?: boolean;
  /**
   * 진행 중 상태 - 버튼 내에 스피너가 표시됨 (작업 진행 중)
   */
  isProgressing?: boolean;
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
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
      isLoading = false,
      isProgressing = false,
      skeletonProps,
      children,
      disabled,
      ...props
    },
    ref,
  ) => {
    // 스켈레톤 UI 렌더링 (페이지/컴포넌트 초기 로딩 시)
    if (isLoading) {
      // 버튼 크기에 따른 높이 값 매핑
      const heightClass = {
        xs: "h-8", // xs 사이즈 추가
        sm: "h-11",
        md: "h-12",
        lg: "h-14",
        xl: "h-16",
      };

      return (
        <Skeleton
          className={cn(
            "w-full rounded-xl",
            heightClass[size || "md"],
            skeletonProps?.className,
          )}
          {...skeletonProps}
        />
      );
    }

    // 버튼의 스피너 크기 설정
    const spinnerSize = {
      xs: 14, // xs 사이즈 추가
      sm: 16,
      md: 18,
      lg: 20,
      xl: 24,
    };

    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size }), className)}
        ref={ref}
        style={{
          boxShadow: hasShadow
            ? "0px 4px 12px 0px rgba(0, 0, 0, 0.40)"
            : "inherit",
        }}
        disabled={disabled || isProgressing} // 진행 중일 때 비활성화
        {...props}
      >
        {isProgressing ? (
          <>
            <Loader2
              className="mr-2 animate-spin"
              size={spinnerSize[size || "md"]}
            />
            {children}
          </>
        ) : (
          children
        )}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
