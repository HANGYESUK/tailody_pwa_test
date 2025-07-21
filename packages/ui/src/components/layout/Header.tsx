import React, { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { Text } from "../common";

interface HeaderProps {
  /**
   * 헤더 제목 (텍스트 또는 React 컴포넌트)
   */
  title?: string | ReactNode;

  /**
   * 페이지 설명 (웹에서 주로 사용)
   */
  description?: string;

  /**
   * 뒤로가기 버튼 표시 여부 (모바일에서 주로 사용)
   */
  showBack?: boolean;

  /**
   * 로고 표시 여부
   */
  showLogo?: boolean;

  /**
   * 로고 이미지 경로
   */
  logoSrc?: string;

  /**
   * 뒤로가기 버튼 클릭 핸들러
   */
  onBack?: () => void;

  /**
   * 좌측 영역 커스텀 컴포넌트
   */
  leftArea?: ReactNode;

  /**
   * 우측 영역 커스텀 컴포넌트
   */
  rightArea?: ReactNode;

  /**
   * 헤더 레이아웃 모드
   * - mobile: 모바일 최적화 (fixed, center-aligned)
   * - desktop: 데스크톱 최적화 (static, left-aligned)
   * - auto: 화면 크기에 따라 자동 조정
   */
  variant?: "mobile" | "desktop" | "auto";

  /**
   * 추가 CSS 클래스
   */
  className?: string;

  /**
   * 헤더 고정 여부
   */
  fixed?: boolean;

  /**
   * 테마 설정
   */
  theme?: "light" | "dark";
}

/**
 * 모바일과 웹에서 재사용 가능한 통합 Header 컴포넌트
 *
 * @example
 * // 모바일 페이지 헤더
 * <Header
 *   title="페이지 제목"
 *   showBack
 *   variant="mobile"
 *   onBack={() => navigate(-1)}
 * />
 *
 * // 웹 관리자 헤더
 * <Header
 *   title="대시보드"
 *   description="시스템 관리"
 *   variant="desktop"
 *   rightArea={<UserProfile />}
 * />
 *
 * // 로고가 있는 메인 헤더
 * <Header
 *   showLogo
 *   logoSrc="/logo.png"
 *   variant="auto"
 *   rightArea={<NavigationMenu />}
 * />
 */
const Header: React.FC<HeaderProps> = ({
  title,
  description,
  showBack = false,
  showLogo = false,
  logoSrc = "/images/logo.png",
  onBack,
  leftArea,
  rightArea,
  variant = "auto",
  className = "",
  fixed = false,
  theme = "light",
}) => {
  // 화면 크기 감지 (실제 프로젝트에서는 useMediaQuery 훅 사용 권장)
  const isMobile =
    variant === "mobile" || (variant === "auto" && window.innerWidth < 768);
  const isDesktop =
    variant === "desktop" || (variant === "auto" && window.innerWidth >= 768);

  const handleBackClick = () => {
    if (onBack) {
      onBack();
    } else {
      window.history.back();
    }
  };

  // 테마별 스타일 클래스
  const themeClasses = {
    light: "bg-white text-gray-900 border-gray-200",
    dark: "bg-gray-900 text-white border-gray-700",
  };

  // 기본 헤더 클래스
  const baseHeaderClasses = `
    ${fixed ? "fixed top-0 left-0 right-0 z-999" : "relative"}
    ${themeClasses[theme]}
    border-b
    transition-all duration-200
  `;

  // 모바일 스타일
  const mobileClasses = `
    h-[52px]
    ${fixed ? "w-full" : ""}
  `;

  // 데스크톱 스타일
  const desktopClasses = `
    min-h-[64px]
    ${fixed ? "w-full" : ""}
  `;

  // 내부 컨테이너 클래스
  const containerClasses = `
    flex items-center justify-center
    ${isMobile ? "h-full px-4 py-2" : "px-6 py-4"}
    ${isMobile && !leftArea && !showBack ? "justify-start" : "justify-between"}
  `;

  // 제목 영역 클래스
  const titleClasses = `
    ${isMobile ? "text-base font-medium" : "text-xl font-semibold"}
    ${isMobile && (showBack || leftArea) ? "flex-1 text-center" : ""}
    ${isDesktop ? "flex-1" : ""}
  `;

  return (
    <header
      className={`${baseHeaderClasses} ${isMobile ? mobileClasses : desktopClasses} ${className}`}
    >
      <div className={containerClasses}>
        {/* 좌측 영역 */}
        <div className="flex items-center gap-3">
          {/* 뒤로가기 버튼 (모바일) */}
          {showBack && isMobile && (
            <button
              type="button"
              onClick={handleBackClick}
              className={`
                p-1 rounded-md transition-colors
                ${
                  theme === "light"
                    ? "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    : "text-gray-300 hover:text-white hover:bg-gray-800"
                }
              `}
              aria-label="뒤로가기"
            >
              <ChevronLeft size={24} />
            </button>
          )}

          {/* 로고 */}
          {showLogo && (
            <a href="/" className="flex-shrink-0">
              <img
                src={logoSrc}
                alt="Logo"
                className={`
                  h-auto
                  ${isMobile ? "h-8 max-w-[120px]" : "h-10 max-w-[200px]"}
                `}
              />
            </a>
          )}

          {/* 커스텀 좌측 영역 */}
          {leftArea && <div className="flex items-center">{leftArea}</div>}
        </div>

        {/* 중앙 제목 영역 */}
        {(title || description) && !showLogo && (
          <div className={`${titleClasses} ${isMobile ? "mx-4" : "text-left"}`}>
            {title && (
              <Text
                variant={`${isMobile ? "default" : "label"}`}
                className="truncate"
              >
                {title}
              </Text>
            )}
            {description && isDesktop && (
              <Text
                className={`
                text-sm mt-1
                ${theme === "light" ? "text-gray-600" : "text-gray-400"}
              `}
              >
                {description}
              </Text>
            )}
          </div>
        )}

        {/* 우측 영역 */}
        {rightArea && (
          <div
            className={`
            flex items-center gap-3
            ${isDesktop ? "flex-1 justify-end" : "flex-shrink-0"}
          `}
          >
            {rightArea}
          </div>
        )}
      </div>

      {/* 모바일에서 description을 별도 영역으로 표시 */}
      {description && isMobile && (
        <div
          className={`
          px-4 pb-2
          ${theme === "light" ? "text-gray-600" : "text-gray-400"}
        `}
        >
          <p className="text-sm">{description}</p>
        </div>
      )}
    </header>
  );
};

export { Header };
