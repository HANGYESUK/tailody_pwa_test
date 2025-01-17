"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { cn } from "../../lib/utils";

const Dialog = DialogPrimitive.Root;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
      "bg-black/30",
    )}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => {
  return (
    <DialogPortal>
      <DialogOverlay className={className} />
      <DialogPrimitive.Content
        ref={ref}
        className={cn(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
          className,
          "!w-[343px] min-w-0 !rounded-xl bg-white !p-4 !pt-8",
        )}
        style={{
          boxShadow: "0px 4px 24px 0px rgba(0, 0, 0, 0.15)",
        }}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
});
DialogContent.displayName = DialogPrimitive.Content.displayName;

interface ModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  footerClassName?: string;
  primaryButton?: React.ReactNode;
  secondaryButton?: React.ReactNode;
  hasSubmit?: boolean;
}

const Modal = ({
  open,
  onOpenChange,
  children,
  footerClassName,
  primaryButton,
  secondaryButton,
  hasSubmit,
}: ModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <VisuallyHidden asChild>
        <DialogPrimitive.Title>Modal</DialogPrimitive.Title>
      </VisuallyHidden>

      {/* widthClass -> modal width 화면 넓이에 맞게 제한 */}
      <DialogContent
        className={cn("mx-auto")}
        // 기본 focus 이벤트 방지
        onOpenAutoFocus={(e) => e.preventDefault()}
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        <article className={cn("flex flex-col items-center gap-6")}>
          <section className="text-center text-base font-medium leading-snug">
            {children}
          </section>

          <footer
            className={cn(
              "w-full",
              secondaryButton ? "flex gap-2" : "block",
              footerClassName,
            )}
          >
            {secondaryButton && (
              <DialogClose asChild>{secondaryButton}</DialogClose>
            )}
            {hasSubmit ? (
              primaryButton
            ) : (
              <DialogClose asChild>{primaryButton}</DialogClose>
            )}
          </footer>
        </article>
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
