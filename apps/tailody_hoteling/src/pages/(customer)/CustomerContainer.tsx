import React, { useState } from "react";
import { DefaultLayout, Header } from "@repo/ui";
import { useHeaderStore } from "@/stores/headerStore.ts";
import { Calendar, Home, MessageSquare, Users } from "lucide-react";
import BottomNav, {
  NavItem,
} from "@/components/common/navigation/BottomNav.tsx";
import { useBottomNavStore } from "@/stores/useBottomNavStore.ts";
import { useNavigate } from "react-router";

export default function CustomerContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerProps = useHeaderStore((state) => state.headerData);

  const isHeaderShow = useHeaderStore((state) => state.isHeaderShow);

  const [activeMenu, setActiveMenu] = useState("home");

  const { isBottomNavbarVisible } = useBottomNavStore();

  const navigate = useNavigate();

  // 네비게이션 메뉴 아이템들
  const navItems: NavItem[] = [
    {
      id: "home",
      icon: Home,
      label: "홈",
    },
    {
      id: "chat",
      icon: MessageSquare,
      label: "문의하기",
    },
    {
      id: "schedule-manage",
      icon: Calendar,
      label: "예약관리",
    },
    {
      id: "mypage",
      icon: Users,
      label: "마이페이지",
    },
  ];

  return (
    <DefaultLayout
      className={`justify-center customer-theme max-w-[375px]`}
      isMobile={true}
    >
      <div className="flex flex-col w-full">
        {isHeaderShow && <Header {...headerProps} variant={"mobile"} />}
        <div
          className={`${isHeaderShow ? "pt-16" : ""} ${isBottomNavbarVisible ? "pb-28" : ""} mx-4 h-full`}
        >
          {children}
        </div>
      </div>
      {isBottomNavbarVisible && (
        <BottomNav
          navItems={navItems}
          activeMenu={activeMenu}
          onMenuClick={(id) => {
            navigate(`./${id}`);
            setActiveMenu(id);
          }}
        />
      )}
    </DefaultLayout>
  );
}
