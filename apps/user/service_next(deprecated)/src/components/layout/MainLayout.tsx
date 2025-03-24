"use client";
import {
  BottomNav,
  DefaultLayout,
  Header,
  PageLayout,
  Paw,
  EnvChart,
  House,
  User,
  NavItemsType,
} from "@repo/ui";
import { useHeaderStore } from "@/stores/headerData";
import { redirect, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Home } from "lucide-react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useBottomNavHideStore } from "@/stores/bottomNavHide";

interface MainLayoutProps {
  children: React.ReactNode;
}

const navExcludePaths = [
  "/login/",
  "/signup/",
  "/signup_complete/",
  "/find-password/",
  "/find-email/",
];
const headerExcludePaths = ["/login/", "/signup_complete/"];

const navItems: NavItemsType[] = [
  {
    label: "홈",
    href: "/",
    icon: Home,
  },
  {
    label: "반려동물 관리",
    href: "/pets-manage",
    icon: Paw,
  },
  {
    label: "환경 차트",
    href: "/env_chart",
    icon: EnvChart,
  },
  {
    label: "하우스 관리",
    href: "/house_manage",
    icon: House,
  },
  {
    label: "마이페이지",
    href: "/mypage",
    icon: User,
  },
];

const queryClient = new QueryClient();

const MainLayout = ({ children }: MainLayoutProps) => {
  const pathname = usePathname();
  const [navVisible, setNavVisible] = useState(true);
  const [headerVisible, setHeaderVisible] = useState(true);

  const bottomNavShow = useBottomNavHideStore(
    (state) => state.bottomNavData.isShow,
  );

  useEffect(() => {
    const isNavExcludePath = navExcludePaths.some((path) => pathname === path);

    const isHeaderExcludePath = headerExcludePaths.some(
      (path) => pathname === path,
    );

    setNavVisible(!isNavExcludePath);
    setHeaderVisible(!isHeaderExcludePath);
  }, [pathname]);

  useEffect(() => {
    if (pathname === "/") {
      redirect("/login");
    }

    console.log("pathname", pathname);
  }, []);

  const headerProps = useHeaderStore((state) => state.headerData);

  return (
    <QueryClientProvider client={queryClient}>
      <DefaultLayout
        className={`flex-1 flex flex-col ${pathname === "/login" ? "self-center" : "self-stretch"}`}
      >
        {headerVisible && <Header {...headerProps} />}
        <PageLayout
          navExcludePaths={navExcludePaths}
          showHeader={headerVisible}
        >
          {children}
        </PageLayout>
        {navVisible && bottomNavShow && <BottomNav navItems={navItems} />}
      </DefaultLayout>
    </QueryClientProvider>
  );
};

export default MainLayout;
