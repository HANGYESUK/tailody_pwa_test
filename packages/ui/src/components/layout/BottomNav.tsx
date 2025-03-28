import { ComponentType, ReactNode, useEffect, useState } from "react";
import { LucideIcon } from "lucide-react";

export type IconComponentType = ComponentType<{
  className?: string;
  size?: number;
}>;

type NavItemsType = {
  label: ReactNode;
  href: string;
  icon?: IconComponentType | LucideIcon;
};

interface BottomNavProps {
  className?: string;
  navItems: NavItemsType[];
}

const BottomNav = ({ className, navItems }: BottomNavProps) => {
  const [isMobile, setIsMobile] = useState(false);
  const [currentPath, setCurrentPath] = useState("/");

  useEffect(() => {
    // 모바일 체크 함수
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    // 현재 경로 설정
    const updatePath = () => {
      setCurrentPath(window.location.pathname);
    };

    // 초기 체크
    checkMobile();
    updatePath();

    // 이벤트 리스너
    window.addEventListener("resize", checkMobile);
    window.addEventListener("popstate", updatePath);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("popstate", updatePath);
    };
  }, []);

  useEffect(() => {
    setCurrentPath(window.location.pathname);
  }, [window.location.pathname]);

  if (!isMobile) {
    return null;
  }

  const handleNavClick = (href: string) => {
    window.location.href = href;
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center">
      <div className="max-w-screen-md w-full">
        <div
          className={`flex h-16 items-center justify-between border-t border-neutral-50 bg-white shadow-sm ${className}`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath.startsWith(item.href);
            const activeStyle = isActive ? "text-primary" : "text-gray-400";

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex flex-1 flex-col items-center justify-start gap-0.5 p-1"
              >
                {!!Icon && <Icon className={`h-6 w-6 ${activeStyle}`} />}
                <div
                  className={`text-center text-xs font-medium ${activeStyle}`}
                >
                  {item.label}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export { BottomNav };
export type { NavItemsType, BottomNavProps };
