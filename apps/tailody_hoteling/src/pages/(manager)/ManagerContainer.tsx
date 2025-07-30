import React, { useMemo } from "react";
import {
  DefaultLayout,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Header,
  Select,
  SidebarProvider,
  Text,
} from "@repo/ui";
import { LogOut } from "lucide-react";
import SideNavbar from "@/components/common/navigation/SideNavbar.tsx";
import { useLocation, useNavigate } from "react-router";
import getPageTitle from "@/utils/getPageTitle.ts";
import { useUser } from "@/hook/useUser.ts";
import { useMyGroups } from "@/hook/useMyGroups.ts";

export default function ManagerContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const location = useLocation();
  const navigate = useNavigate();

  const { groups, selectedGroup, setSelectedGroup, getGroupById } =
    useMyGroups();

  const { user } = useUser();

  const groupSelectOption = useMemo(() => {
    return groups.map((item) => ({
      label: item.name,
      value: item.id.toString(),
    }));
  }, [groups, location]);

  const handleGroupChange = (value: string) => {
    const group = getGroupById(Number(value));
    setSelectedGroup(group || null);
  };

  const isManager = useMemo(() => {
    return location.pathname.split("/")[1] === "manager";
  }, [location.pathname]);

  const pathName = useMemo(() => {
    return location.pathname.split("/")[2];
  }, [location.pathname]);

  const headerTitle = getPageTitle(isManager, pathName);

  // 로그아웃 처리
  const handleLogout = () => {
    // 토큰 제거
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("id");
    localStorage.removeItem("selectedGroup");
    // 로그인 페이지로 리다이렉트
    navigate("/");
  };

  return (
    <DefaultLayout>
      <SidebarProvider>
        <SideNavbar />
        <div className="flex flex-col w-full h-screen">
          <Header
            variant={"desktop"}
            title={headerTitle}
            rightArea={
              <div className={"flex gap-2 items-center w-full"}>
                <div className={"flex-1"}>
                  <Select
                    options={groupSelectOption}
                    placeholder={"그룹을 선택해주세요."}
                    value={selectedGroup?.id.toString() || ""}
                    onValueChange={handleGroupChange}
                  />
                </div>

                {/* DropdownMenu 컴포넌트 사용 */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <div className={"cursor-pointer "}>
                      <Text variant={"label"} className={"text-sm"}>
                        {user?.name}
                      </Text>
                    </div>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent className="w-56" align="end">
                    {/* 사용자 정보 섹션 */}
                    <DropdownMenuLabel className="pb-2">
                      <div className="flex flex-col space-y-1">
                        <Text
                          variant="label"
                          size="sm"
                          className="font-semibold"
                        >
                          {user?.name}
                        </Text>
                        {user?.email && (
                          <Text variant="secondary" size="xs">
                            {user.email}
                          </Text>
                        )}
                      </div>
                    </DropdownMenuLabel>

                    <DropdownMenuSeparator />

                    {/* 로그아웃 메뉴 아이템 */}
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-red-600 focus:text-red-700 focus:bg-red-50 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      <span>로그아웃</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            }
          />
          <main className="flex-1 overflow-auto manager-content px-8">
            {children}
          </main>
        </div>
      </SidebarProvider>
    </DefaultLayout>
  );
}
