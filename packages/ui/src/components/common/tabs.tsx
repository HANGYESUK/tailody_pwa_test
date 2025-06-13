import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

interface TabItem {
  value: string;
  label: string;
  content?: React.ReactNode;
}

// TabsList variants 정의
const tabsListVariants = cva("flex items-center justify-start gap-1", {
  variants: {
    variant: {
      default: "bg-muted rounded-xl p-1",
      outline: "border border-border rounded-xl p-1",
      ghost: "bg-transparent",
      underline: "bg-transparent border-b border-border",
      pills: "bg-transparent gap-2",
    },
    size: {
      sm: "h-8",
      md: "h-11",
      lg: "h-14",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

// TabsTrigger variants 정의
const tabsTriggerVariants = cva(
  "flex items-center justify-center whitespace-nowrap font-medium focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 transition-all",
  {
    variants: {
      variant: {
        default: [
          "flex-1 text-muted-foreground font-bold",
          "data-[state=active]:bg-blue-50 data-[state=active]:text-primary data-[state=active]:rounded-lg",
        ],
        outline: [
          "flex-1 text-muted-foreground border border-transparent",
          "data-[state=active]:border-blue-50 data-[state=active]:text-primary data-[state=active]:bg-blue-50 data-[state=active]:rounded-lg",
        ],
        ghost: [
          "flex-1 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg",
          "data-[state=active]:bg-blue-50 data-[state=active]:text-primary data-[state=active]:font-semibold data-[state=active]:rounded-lg",
        ],
        underline: [
          "flex-1 text-muted-foreground border-b-2 border-transparent rounded-none",
          "data-[state=active]:text-primary data-[state=active]:border-blue-50",
        ],
        pills: [
          "px-4 text-muted-foreground bg-muted rounded-full hover:bg-muted/80",
          "data-[state=active]:text-primary data-[state=active]:bg-blue-50",
        ],
      },
      size: {
        sm: "h-6 p-1 text-sm",
        md: "h-9 p-2 text-base",
        lg: "h-12 p-3 text-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> &
    VariantProps<typeof tabsListVariants>
>(({ className, variant, size, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(tabsListVariants({ variant, size }), className)}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> &
    VariantProps<typeof tabsTriggerVariants>
>(({ className, variant, size, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(tabsTriggerVariants({ variant, size }), className)}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn("mt-2 focus-visible:outline-none", className)}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

interface TabsProps extends VariantProps<typeof tabsListVariants> {
  items: TabItem[];
  activeTab?: string;
  className?: string;
  onChange?: (value: string) => void;
  showContent?: boolean;
  triggerClassName?: string;
  contentClassName?: string;
  backgroundColor?: string; // 배경색 지정 prop 추가
}

const CustomTabs = ({
  items,
  activeTab,
  className,
  onChange,
  showContent = true,
  variant = "default",
  size = "md",
  triggerClassName,
  contentClassName,
  backgroundColor, // 새로운 prop 추가
}: TabsProps) => {
  const handleTabChange = (value: string) => {
    onChange?.(value);
  };

  return (
    <TabsPrimitive.Root
      value={activeTab}
      onValueChange={handleTabChange}
      className={className}
    >
      <TabsList
        variant={variant}
        size={size}
        className={cn("w-full", backgroundColor && `bg-[${backgroundColor}]`)}
        style={backgroundColor ? { backgroundColor } : undefined}
      >
        {items.map((item) => (
          <TabsTrigger
            key={item.value}
            value={item.value}
            variant={variant}
            size={size}
            className={triggerClassName}
          >
            {item.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {showContent &&
        items.map((item) => (
          <TabsContent
            key={item.value}
            value={item.value}
            className={contentClassName}
          >
            {item.content}
          </TabsContent>
        ))}
    </TabsPrimitive.Root>
  );
};

export { CustomTabs, tabsListVariants, tabsTriggerVariants };
export type { TabItem, TabsProps };
