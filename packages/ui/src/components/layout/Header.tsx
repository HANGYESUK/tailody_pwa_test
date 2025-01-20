import React, { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";

interface HeaderProps {
  title?: string | ReactNode;
  showBack?: boolean;
  isLogo?: boolean;
  subTitle?: string;
  handleBack?: () => void;
  rightButton?: ReactNode;
  className?: string;
  logoSrc?: string;
}

const Header = ({
  title,
  showBack = false,
  isLogo = false,
  subTitle,
  handleBack,
  rightButton,
  className = "",
  logoSrc = "/images/logo.png",
}: HeaderProps) => {
  const combinedClassName = `fixed top-0 left-0 right-0 z-10 h-[48px] flex justify-center ${className}`;

  const handleBackClick = () => {
    if (handleBack) {
      handleBack();
    } else {
      window.history.back();
    }
  };

  return (
    <header className={combinedClassName}>
      <div className="relative w-full max-w-[500px] bg-white">
        <div
          className={`flex h-12 w-full items-center px-4 py-1 border-b border-neutral-50 
          ${subTitle || rightButton ? "justify-between" : "justify-start"}`}
        >
          {showBack && (
            <button
              type="button"
              onClick={handleBackClick}
              className="text-gray-500"
            >
              <ChevronLeft size={24} />
            </button>
          )}
          {isLogo && (
            <a href="/">
              <img
                src={logoSrc}
                alt="Logo"
                width={166}
                height={32}
                className="h-8 w-auto"
              />
            </a>
          )}
          {title && <h2 className="text-base font-medium">{title}</h2>}
          {subTitle && (
            <>
              <h3 className="text-center text-base font-medium">{subTitle}</h3>
              {/* Spacer button for alignment when using justify-between */}
              <button type="button" className="invisible">
                <ChevronLeft size={24} />
              </button>
            </>
          )}
          {rightButton}
        </div>
      </div>
    </header>
  );
};

Header.displayName = "HeaderLayout";

export { Header };
