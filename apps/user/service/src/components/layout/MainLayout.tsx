import {
  BottomNav,
  DefaultLayout,
  EnvChart,
  Header,
  House,
  NavItemsType,
  PageLayout,
  Paw,
  User,
} from "@repo/ui";
import { useHeaderStore } from "@/stores/headerData";
import { useEffect, useState } from "react";
import { Home } from "lucide-react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useBottomNavHideStore } from "@/stores/bottomNavHide";
import { useLocation, useNavigate } from "react-router-dom";

interface MainLayoutProps {
  children: React.ReactNode;
}

const navExcludePaths = [
  "/login",
  "/signup",
  "/signup_complete",
  "/find-password",
  "/find-email",
  "/find-password/password-reset",
];

const headerExcludePaths = ["/login", "/signup_complete"];

const navItems: NavItemsType[] = [
  {
    label: "홈",
    href: "/home",
    icon: Home,
  },
  {
    label: "하우스 관리",
    href: "/houses-manage",
    icon: House,
  },
  {
    label: "환경 차트",
    href: "/env-chart",
    icon: EnvChart,
  },
  {
    label: "반려동물 관리",
    href: "/pets-manage",
    icon: Paw,
  },
  {
    label: "마이페이지",
    href: "/mypage",
    icon: User,
  },
];

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
      staleTime: 5 * 60 * 1000, // 5분
    },
  },
});

const MainLayout = ({ children }: MainLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [navVisible, setNavVisible] = useState(true);
  const [headerVisible, setHeaderVisible] = useState(true);

  const bottomNavShow = useBottomNavHideStore(
    (state) => state.bottomNavData.isShow,
  );

  const headerProps = useHeaderStore((state) => state.headerData);

  useEffect(() => {
    const isNavExcludePath = navExcludePaths.includes(location.pathname);
    const isHeaderExcludePath = headerExcludePaths.includes(location.pathname);

    setNavVisible(!isNavExcludePath);
    setHeaderVisible(!isHeaderExcludePath);
  }, [location.pathname]);

  useEffect(() => {
    if (location.pathname === "/") {
      navigate("/home");
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <DefaultLayout
        className={`flex flex-col w-full h-screen max-w-screen-md mx-auto overflow-hidden
        ${location.pathname === "/login" ? "self-center" : "self-stretch"}
        ${navVisible && bottomNavShow ? "mb-6" : ""}
        `}
      >
        {headerVisible && <Header {...headerProps} className="flex-shrink-0" />}
        <PageLayout
          navExcludePaths={navExcludePaths}
          showHeader={headerVisible}
          forceNavVisible={navVisible && bottomNavShow}
          className="flex-1"
        >
          <div className="w-full h-full">{children}</div>
        </PageLayout>
        {navVisible && bottomNavShow && (
          <BottomNav navItems={navItems} className="flex-shrink-0" />
        )}
      </DefaultLayout>
    </QueryClientProvider>
  );
};

export default MainLayout;
