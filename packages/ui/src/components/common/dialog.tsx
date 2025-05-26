import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { cn } from "../../lib/utils";
import { useMemo } from "react";
import { X } from "lucide-react";
import { Text } from "./text";

const Dialog = DialogPrimitive.Root;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay> & {
    disableBackdropClick?: boolean;
  }
>(({ className, disableBackdropClick, ...props }, ref) => (
  <DialogPrimitive.Overlay
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className,
      "bg-black/30",
    )}
    onClick={disableBackdropClick ? (e) => e.preventDefault() : undefined}
    {...props}
  />
));
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;

const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & {
    contentClassName?: string;
    disableBackdropClick?: boolean;
  }
>(
  (
    { className, contentClassName, children, disableBackdropClick, ...props },
    ref,
  ) => {
    return (
      <DialogPortal>
        <DialogOverlay
          className={className}
          disableBackdropClick={disableBackdropClick}
        />
        <DialogPrimitive.Content
          ref={ref}
          className={cn(
            "fixed left-[50%] top-[50%] z-50 grid translate-x-[-50%] translate-y-[-50%] gap-4 bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
            // 기본 크기는 조건부로 적용
            !contentClassName &&
              "w-full max-w-lg !w-[343px] min-w-0 !rounded-xl bg-white !p-0",
            contentClassName,
          )}
          style={{
            boxShadow: "0px 4px 24px 0px rgba(0, 0, 0, 0.15)",
          }}
          onPointerDownOutside={
            disableBackdropClick ? (e) => e.preventDefault() : undefined
          }
          onEscapeKeyDown={
            disableBackdropClick ? (e) => e.preventDefault() : undefined
          }
          {...props}
        >
          {children}
        </DialogPrimitive.Content>
      </DialogPortal>
    );
  },
);
DialogContent.displayName = DialogPrimitive.Content.displayName;

const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex flex-col space-y-1.5 text-center sm:text-left",
      className,
    )}
    {...props}
  />
);
DialogHeader.displayName = "DialogHeader";

const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg font-semibold leading-none tracking-tight",
      className,
    )}
    {...props}
  />
));
DialogTitle.displayName = DialogPrimitive.Title.displayName;

interface ModalProps {
  open: boolean;
  onOpenChange: () => void;
  children: React.ReactNode;
  title?: string;
  showCloseIcon?: boolean;
  footerClassName?: string;
  primaryButton?: React.ReactNode;
  secondaryButton?: React.ReactNode;
  hasSubmit?: boolean;
  disableBackdropClick?: boolean;
  contentClassName?: string;
  width?: string;
  height?: string;
  maxWidth?: string;
  maxHeight?: string;
  customSize?: boolean;
}

const Modal = ({
  open,
  onOpenChange,
  children,
  title,
  showCloseIcon = true,
  footerClassName,
  primaryButton,
  secondaryButton,
  hasSubmit,
  disableBackdropClick = false,
  contentClassName,
  width,
  height,
  maxWidth,
  maxHeight,
  customSize = false,
}: ModalProps) => {
  // 커스텀 사이즈를 위한 스타일 생성
  const customStyles = useMemo(() => {
    if (!customSize) return {};

    return {
      width,
      height,
      maxWidth,
      maxHeight,
    };
  }, [customSize, width, height, maxWidth, maxHeight]);

  // 커스텀 사이즈일 때 사용할 클래스명
  const customContentClassName = useMemo(() => {
    if (!customSize) return contentClassName;

    return cn(
      "w-full h-full bg-white rounded-xl p-0 max-w-none max-h-none overflow-hidden",
      contentClassName,
    );
  }, [customSize, contentClassName]);

  const handleClose = () => {
    if (!disableBackdropClick) {
      onOpenChange();
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={disableBackdropClick ? undefined : onOpenChange}
    >
      {title ? (
        <DialogPrimitive.Title className="sr-only">
          {title}
        </DialogPrimitive.Title>
      ) : (
        <VisuallyHidden asChild>
          <DialogPrimitive.Title>Modal</DialogPrimitive.Title>
        </VisuallyHidden>
      )}
      <DialogContent
        className={cn("mx-auto")}
        contentClassName={customContentClassName}
        style={customSize ? customStyles : undefined}
        disableBackdropClick={disableBackdropClick}
        onOpenAutoFocus={(e) => e.preventDefault()}
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        {customSize ? (
          // 커스텀 사이즈일 때 - 헤더, 컨텐츠, 푸터 모두 포함
          <div className="flex flex-col w-full overflow-hidden">
            {/* 고정 헤더 영역 */}
            {(title || showCloseIcon) && (
              <header className="flex-shrink-0 flex items-center justify-center p-4">
                <Text
                  variant={"label"}
                  size={"2xl"}
                  className={`text-center flex-1 ${showCloseIcon ? "mr-6" : ""}`}
                >
                  {title}
                </Text>
                {showCloseIcon && (
                  <X
                    size={20}
                    className="text-gray-500 cursor-pointer"
                    onClick={onOpenChange}
                  />
                )}
              </header>
            )}

            {/* 스크롤 가능한 컨텐츠 영역 */}
            <div className="flex-1 overflow-auto">{children}</div>

            {/* 고정 푸터 영역 - customSize일 때도 표시 */}
            {(primaryButton || secondaryButton) && (
              <footer
                className={cn(
                  "flex-shrink-0 w-full p-4 pt-2",
                  secondaryButton
                    ? "flex gap-2 justify-center"
                    : "flex justify-center",
                  footerClassName,
                )}
              >
                {hasSubmit ? primaryButton : <div>{primaryButton}</div>}
                {secondaryButton && <div>{secondaryButton}</div>}
              </footer>
            )}
          </div>
        ) : (
          // 기본 모달 레이아웃
          <div className="flex flex-col max-h-full">
            {/* 고정 헤더 영역 */}
            {(title || showCloseIcon) && (
              <header className="flex-shrink-0 flex items-center justify-center p-4 pb-2">
                <Text
                  variant={"label"}
                  size={"2xl"}
                  className={`text-center flex-1 ${showCloseIcon ? "mr-6" : ""}`}
                >
                  {title}
                </Text>
                {showCloseIcon && (
                  <X
                    size={20}
                    className="text-gray-500 cursor-pointer"
                    onClick={onOpenChange}
                  />
                )}
              </header>
            )}

            {/* 스크롤 가능한 컨텐츠 영역 */}
            <div className="flex-1 overflow-auto px-4">
              <section className="text-center text-base font-medium leading-snug w-full pb-4">
                {children}
              </section>
            </div>

            {/* 고정 푸터 영역 */}
            {(primaryButton || secondaryButton) && (
              <footer
                className={cn(
                  "flex-shrink-0 w-full p-4 pt-2",
                  secondaryButton
                    ? "flex gap-2 justify-center"
                    : "flex justify-center",
                  footerClassName,
                )}
              >
                {hasSubmit ? primaryButton : <div>{primaryButton}</div>}
                {secondaryButton && <div>{secondaryButton}</div>}
              </footer>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export { Modal };
