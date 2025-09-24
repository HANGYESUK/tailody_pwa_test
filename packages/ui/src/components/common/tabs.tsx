import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";
import { ChevronRight } from "lucide-react";

interface TabItem {
  value: string;
  label: string;
  content?: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
  badge?: string | number;
}

// TabsList variants 정의
const tabsListVariants = cva("flex items-center justify-start w-fit", {
  variants: {
    variant: {
      default: "bg-white rounded-lg p-1 gap-1",
      outline: "border border-border rounded-xl p-1 gap-1",
      ghost: "bg-transparent gap-1",
      underline: "bg-transparent border-b border-border gap-1",
      pills: "bg-transparent gap-2",
      buttons: "bg-transparent gap-1",
      breadcrumb: "bg-gray-100 rounded-lg p-1 gap-0",
    },
    size: {
      xs: "h-7 p-0.5",
      sm: "h-8 p-1",
      md: "h-10 p-1",
      lg: "h-12 p-1.5",
      xl: "h-14 p-2",
    },
    orientation: {
      horizontal: "flex-row",
      vertical: "flex-col w-fit",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
    orientation: "horizontal",
  },
});

// TabsTrigger variants 정의
const tabsTriggerVariants = cva(
  "flex items-center justify-center whitespace-nowrap font-medium focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 transition-all relative",
  {
    variants: {
      variant: {
        default: [
          "px-3 py-1.5 text-gray-400 rounded-md",
          "data-[state=active]:bg-primary-50 data-[state=active]:text-primary-600 data-[state=active]:shadow-sm",
          "hover:text-gray-900",
        ],
        outline: [
          "px-3 py-1.5 text-muted-foreground border border-transparent rounded-lg",
          "data-[state=active]:border-border data-[state=active]:text-primary data-[state=active]:bg-background",
        ],
        ghost: [
          "px-3 py-1.5 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg",
          "data-[state=active]:bg-accent data-[state=active]:text-accent-foreground data-[state=active]:font-semibold",
        ],
        underline: [
          "px-3 py-1.5 text-muted-foreground border-b-2 border-transparent rounded-none",
          "data-[state=active]:text-primary data-[state=active]:border-primary",
        ],
        pills: [
          "px-4 py-1.5 text-muted-foreground bg-muted rounded-full hover:bg-muted/80",
          "data-[state=active]:text-primary-foreground data-[state=active]:bg-primary",
        ],
        buttons: [
          "px-3 py-1.5 text-muted-foreground bg-background border border-border rounded-md hover:bg-muted shadow-sm",
          "data-[state=active]:text-primary data-[state=active]:bg-primary/10 data-[state=active]:border-primary/20 data-[state=active]:shadow-md",
        ],
        breadcrumb: [
          "px-3 py-1.5 text-gray-400 rounded-md gap-2",
          "data-[state=active]:bg-white data-[state=active]:text-gray-900 data-[state=active]:shadow-sm",
          "hover:text-gray-600",
        ],
      },
      size: {
        xs: "text-xs min-w-[40px]",
        sm: "text-sm min-w-[50px]",
        md: "text-sm min-w-[60px]",
        lg: "text-base font-bold min-w-[80px]",
        xl: "text-lg font-bold min-w-[100px]",
      },
      orientation: {
        horizontal: "",
        vertical: "w-full justify-start",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      orientation: "horizontal",
    },
  },
);

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List> &
    VariantProps<typeof tabsListVariants>
>(({ className, variant, size, orientation, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(tabsListVariants({ variant, size, orientation }), className)}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> &
    VariantProps<typeof tabsTriggerVariants> & {
      icon?: React.ReactNode;
      badge?: string | number;
      showSeparator?: boolean;
      isLast?: boolean;
    }
>(
  (
    {
      className,
      variant,
      size,
      orientation,
      icon,
      badge,
      children,
      showSeparator,
      isLast,
      ...props
    },
    ref,
  ) => (
    <>
      <TabsPrimitive.Trigger
        ref={ref}
        className={cn(
          tabsTriggerVariants({ variant, size, orientation }),
          className,
        )}
        {...props}
      >
        {icon && <span className="shrink-0">{icon}</span>}
        {children}
        {badge && (
          <span className="ml-1 bg-primary/20 text-primary text-xs px-1.5 py-0.5 rounded-full min-w-[18px] h-[18px] flex items-center justify-center">
            {badge}
          </span>
        )}
      </TabsPrimitive.Trigger>
      {showSeparator && !isLast && (
        <ChevronRight className="h-4 w-4 text-gray-400 mx-1" />
      )}
    </>
  ),
);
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
  defaultValue?: string;
  className?: string;
  onChange?: (value: string) => void;
  showContent?: boolean;
  triggerClassName?: string;
  contentClassName?: string;
  backgroundColor?: string;
  activeColor?: string;
  textColor?: string;
  activeBorderColor?: string;
  fullWidth?: boolean;
  showSeparator?: boolean;
}

const CustomTabs = ({
  items,
  activeTab,
  defaultValue,
  className,
  onChange,
  showContent = true,
  variant = "default",
  size = "md",
  orientation = "horizontal",
  triggerClassName,
  contentClassName,
  backgroundColor,
  activeColor,
  textColor,
  activeBorderColor,
  fullWidth = false,
  showSeparator = false,
}: TabsProps) => {
  const handleTabChange = (value: string) => {
    onChange?.(value);
  };

  const customStyle = {
    ...(backgroundColor && { backgroundColor }),
    ...(activeColor && { "--active-color": activeColor }),
    ...(textColor && { "--text-color": textColor }),
    ...(activeBorderColor && { "--active-border-color": activeBorderColor }),
  } as React.CSSProperties & {
    "--active-color"?: string;
    "--text-color"?: string;
    "--active-border-color"?: string;
  };

  const isBreadcrumb = variant === "breadcrumb" || showSeparator;

  return (
    <TabsPrimitive.Root
      value={activeTab}
      defaultValue={defaultValue || items[0]?.value}
      onValueChange={handleTabChange}
      className={cn(className, orientation === "vertical" && "flex gap-4")}
      orientation={orientation ? orientation : "horizontal"}
    >
      <TabsList
        variant={variant}
        size={size}
        orientation={orientation}
        className={cn(
          // fullWidth prop이 true일 때만 w-full 적용, 아니면 기본적으로 w-fit 유지
          fullWidth && orientation === "horizontal" && "w-full",
          orientation === "vertical" && "h-fit",
          activeColor && [
            "[&_[data-state=active]]:bg-[var(--active-color)]",
            "[&_[data-state=active]]:text-white",
          ],
          textColor && "[&_button]:text-[var(--text-color)]",
          activeBorderColor &&
            variant === "underline" && [
              "[&_[data-state=active]]:border-[var(--active-border-color)]",
            ],
        )}
        style={customStyle}
      >
        {items.map((item, index) => (
          <TabsTrigger
            key={item.value}
            value={item.value}
            variant={variant}
            size={size}
            orientation={orientation}
            className={cn(triggerClassName, item.disabled && "opacity-50")}
            disabled={item.disabled}
            icon={item.icon}
            badge={item.badge}
            showSeparator={isBreadcrumb}
            isLast={index === items.length - 1}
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
            className={cn(
              contentClassName,
              orientation === "vertical" && "flex-1 mt-0",
            )}
          >
            {item.content}
          </TabsContent>
        ))}
    </TabsPrimitive.Root>
  );
};

export {
  CustomTabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  tabsListVariants,
  tabsTriggerVariants,
};
export type { TabItem, TabsProps };
