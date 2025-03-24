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
    label: "반려동물 관리",
    href: "/pets-manage",
    icon: Paw,
  },
  {
    label: "환경 차트",
    href: "/env-chart",
    icon: EnvChart,
  },
  {
    label: "하우스 관리",
    href: "/houses-manage",
    icon: House,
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
    const isToken = !!localStorage.getItem("token");
    const isSignPage =
      location.pathname === "/find-email" ||
      location.pathname === "/signup" ||
      location.pathname === "/find-password" ||
      location.pathname === "/find-password/password-reset";

    if (!isToken && !isSignPage) {
      navigate("/login", { replace: true });
    } else if (location.pathname === "/") {
      navigate("/home");
    }
  }, []);

  // 하단 네비게이션이 있는지 여부에 따라 패딩 값 조정
  const contentPadding = navVisible && bottomNavShow ? "pb-20" : "pb-6";

  return (
    <QueryClientProvider client={queryClient}>
      <DefaultLayout
        className={`flex flex-col w-full h-screen max-w-screen-md mx-auto px-6 
        ${location.pathname === "/login" ? "self-center" : "self-stretch"}
        ${navVisible && bottomNavShow && "mb-6"}
        `}
      >
        {headerVisible && <Header {...headerProps} className="flex-shrink-0" />}
        <PageLayout
          navExcludePaths={navExcludePaths}
          showHeader={headerVisible}
          className={`flex-1 overflow-y-auto overflow-x-hidden ${contentPadding}`}
        >
          <div className="w-full h-full">{children}</div>
        </PageLayout>
        {navVisible && bottomNavShow && (
          <BottomNav navItems={navItems} className="flex-shrink-0 z-10" />
        )}
      </DefaultLayout>
    </QueryClientProvider>
  );
};

export default MainLayout;
