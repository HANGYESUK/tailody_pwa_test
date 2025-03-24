import * as React from "react";
import { Drawer as DrawerPrimitive } from "vaul";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

import { Down } from "../icons";
import { cn } from "../../lib/utils";

const DrawerRoot = ({
  shouldScaleBackground = true,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>) => (
  <DrawerPrimitive.Root
    shouldScaleBackground={shouldScaleBackground}
    {...props}
  />
);
DrawerRoot.displayName = "DrawerRoot";

const DrawerPortal = DrawerPrimitive.Portal;

const DrawerOverlay = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DrawerPrimitive.Overlay
    ref={ref}
    className={cn("fixed inset-0 z-50", className, "bg-black/30")}
    {...props}
  />
));
DrawerOverlay.displayName = DrawerPrimitive.Overlay.displayName;

const DrawerContent = React.forwardRef<
  React.ElementRef<typeof DrawerPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Content>
>(({ className, children, ...props }, ref) => (
  <DrawerPortal>
    <DrawerOverlay className={className} />
    <DrawerPrimitive.Content
      ref={ref}
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 mt-24 flex flex-col rounded-t-[10px] bg-background",
        "rounded-tl-2xl rounded-tr-2xl bg-white px-4 pb-12 pt-3",
        // h-auto 제거: 외부에서 전달된 높이 관련 클래스가 적용될 수 있도록
        className,
      )}
      style={{
        boxShadow: "0px -4px 24px 0px rgba(0, 0, 0, 0.15)",
        maxHeight: "90vh", // 기본 최대 높이 설정 (필요에 따라 조정)
        ...props.style, // 외부에서 전달된 style 적용
      }}
      {...props}
    >
      {children}
    </DrawerPrimitive.Content>
  </DrawerPortal>
));
DrawerContent.displayName = "DrawerContent";

type DrawerListType = {
  icon: React.ElementType;
  label: string;
  onClick?: () => void;
};
interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  drawerList?: DrawerListType[];
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties; // style prop 추가
}

const Drawer = ({
  title,
  drawerList,
  open,
  onOpenChange,
  children,
  className,
  style, // style 추가
}: DrawerProps) => {
  return (
    <DrawerRoot open={open} onOpenChange={onOpenChange}>
      <VisuallyHidden asChild>
        <DrawerPrimitive.Title>Drawer</DrawerPrimitive.Title>
      </VisuallyHidden>

      <DrawerContent
        className={cn("mx-auto", className)}
        style={style} // style 전달
      >
        {children ? (
          children
        ) : (
          <section className="flex flex-col items-center justify-start overflow-y-auto">
            <Down className="mb-3 h-6 w-6 text-[#bbbbbb]" />

            <h3 className="mb-6 w-full text-lg font-bold">{title}</h3>

            <ul className="flex w-full flex-col items-start justify-center gap-3">
              {drawerList?.map(({ icon: Icon, label, onClick }, i) => (
                <li key={i} className="w-full">
                  <button
                    onClick={() => {
                      onOpenChange(false);
                      if (onClick) {
                        onClick();
                      }
                    }}
                    className="flex h-11 w-full items-center justify-start gap-3 bg-white px-2 hover:bg-gray-50"
                  >
                    <Icon className="h-8 w-8 rounded" />
                    <div className="text-base font-medium">{label}</div>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </DrawerContent>
    </DrawerRoot>
  );
};

export { Drawer };
