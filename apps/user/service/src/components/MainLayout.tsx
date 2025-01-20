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
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Home } from "lucide-react";

interface MainLayoutProps {
  children: React.ReactNode;
}

const authPaths = ["/signin", "/signup", "/find-password", "/find-email"];
const excludePaths = [""];

const navItems: NavItemsType[] = [
  {
    label: "홈",
    href: "/",
    icon: Home,
  },
  {
    label: "반려동물 관리",
    href: "/pet_manage",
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

const MainLayout = ({ children }: MainLayoutProps) => {
  const pathname = usePathname();
  const [navVisible, setNavVisible] = useState(true);

  useEffect(() => {
    const pathParts = pathname.split("/").filter(Boolean);
    const isExcludePath = [...authPaths, ...excludePaths].some((path) =>
      pathname.includes(path),
    );
    const shouldShowNav =
      pathname === "/" || (!isExcludePath && pathParts.length <= 1);

    setNavVisible(shouldShowNav);
  }, [pathname]);

  const headerProps = useHeaderStore((state) => state.headerData);

  return (
    <DefaultLayout>
      <Header {...headerProps} />
      <PageLayout excludePaths={authPaths}>{children}</PageLayout>
      {navVisible && <BottomNav navItems={navItems} />}
    </DefaultLayout>
  );
};

export default MainLayout;
