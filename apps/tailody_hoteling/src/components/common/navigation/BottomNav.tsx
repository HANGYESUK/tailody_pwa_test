import React, { ComponentType, ReactNode } from "react";
import { Home, Calendar, Users, Settings, LucideIcon } from "lucide-react";

export interface NavItem {
  id: string;
  icon:
    | ComponentType<{
        className?: string;
        size?: number;
      }>
    | LucideIcon;
  label: string;
  disabled?: boolean;
}

export interface BottomNavbarProps {
  /** 네비게이션 메뉴 아이템들 */
  navItems: NavItem[];
  /** 현재 활성화된 메뉴 */
  activeMenu: string;
  /** 메뉴 클릭 핸들러 */
  onMenuClick: (menu: string) => void;
  /** 전체 비활성화 여부 */
  disabled?: boolean;
  /** 개별 메뉴 비활성화 설정 */
  disabledItems?: string[];
  /** 커스텀 클래스명 */
  className?: string;
}

// ============================================================================
// BottomNavbar 컴포넌트
// ============================================================================
const BottomNavbar = ({
  navItems,
  activeMenu,
  onMenuClick,
  disabled = false,
  disabledItems = [],
  className = "",
}: BottomNavbarProps) => {
  // 메뉴 클릭 핸들러
  const handleMenuClick = (menuId: string, isItemDisabled: boolean) => {
    if (disabled || isItemDisabled) return;
    onMenuClick(menuId);
  };

  return (
    <nav
      className={`
        fixed bottom-0 left-0 right-0 
        bg-white border-t border-gray-200 
        px-4 py-2 
        shadow-lg
        z-50
        ${disabled ? "opacity-60" : ""}
        ${className}
      `}
      role="navigation"
      aria-label="하단 내비게이션"
    >
      <div className="flex items-center justify-between max-w-md mx-auto">
        {navItems.map(({ id, icon: Icon, label, disabled: itemDisabled }) => {
          const isActive = activeMenu === id;
          const isDisabled = disabled || itemDisabled;

          return (
            <button
              key={id}
              onClick={() => handleMenuClick(id, itemDisabled || false)}
              disabled={isDisabled}
              className={`
                flex flex-col items-center justify-center
                px-3 py-2 rounded-lg
                transition-all duration-200 ease-in-out
                min-w-[60px]
                ${isActive ? "text-primary  scale-105" : "text-gray-500"}
                ${
                  !isDisabled && !isActive
                    ? "hover:text-gray-700 hover:bg-gray-50 active:scale-95"
                    : ""
                }
                ${
                  isDisabled
                    ? "opacity-40 cursor-not-allowed"
                    : "cursor-pointer"
                }
              `}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              aria-disabled={isDisabled}
            >
              {/* 아이콘 */}
              <div className="relative">
                <Icon
                  size={24}
                  className={`
                    transition-transform duration-200
                    ${isActive ? "scale-110" : ""}
                  `}
                />
              </div>

              {/* 라벨 */}
              <span
                className={`
                  text-xs mt-1 font-medium
                  transition-all duration-200
                  ${isActive ? "font-semibold" : ""}
                `}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>

      {/* 시각적 홈 인디케이터 (iPhone 스타일) */}
      <div className="flex justify-center mt-1 pb-1">
        <div className="w-32 h-1 bg-gray-300 rounded-full opacity-60" />
      </div>
    </nav>
  );
};

export default BottomNavbar;
