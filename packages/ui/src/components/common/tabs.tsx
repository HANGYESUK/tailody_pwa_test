"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "../../lib/utils";

interface TabItem {
  value: string;
  label: string;
  content?: React.ReactNode;
}

const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "flex h-11 p-1 bg-neutral-50 rounded-xl items-center justify-start gap-1",
      className,
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    className={cn(
      // 기본 레이아웃
      "flex flex-1 items-center justify-center whitespace-nowrap h-9",
      // 패딩과 텍스트
      "p-2 text-base",
      // 기본 상태
      "text-neutral-200 font-medium",
      // 활성화 상태
      "data-[state=active]:bg-brand-500 data-[state=active]:text-white data-[state=active]:font-semibold data-[state=active]:rounded-lg",
      // 접근성
      "focus-visible:outline-none",
      // 비활성화 상태
      "disabled:pointer-events-none disabled:opacity-50",
      className,
    )}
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

interface TabsProps {
  items: TabItem[];
  activeTab?: string;
  className?: string;
  onChange?: (value: string) => void;
  showContent?: boolean;
}

const CustomTabs = ({
  items,
  activeTab,
  className,
  onChange,
  showContent,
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
      <TabsList className="w-full">
        {items.map((item) => (
          <TabsTrigger key={item.value} value={item.value}>
            {item.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {showContent &&
        items.map((item) => (
          <TabsContent key={item.value} value={item.value}>
            {item.content}
          </TabsContent>
        ))}
    </TabsPrimitive.Root>
  );
};

export { CustomTabs };
