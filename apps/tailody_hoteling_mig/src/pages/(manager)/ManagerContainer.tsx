import React, { useEffect, useMemo } from "react";
import { SidebarProvider, Header, Select, Text, DefaultLayout } from "@repo/ui";
import SideNavbar from "@/components/common/SideNavbar.tsx";
import { useLocation } from "react-router";
import { useGroups } from "@/hook/useGroups.ts";
import getPageTitle from "@/utils/getPageTitle.ts";
import { useUser } from "@/hook/useUser.ts";

export default function ManagerContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const location = useLocation();

  const { groups, selectedGroup, setSelectedGroup, getGroupById } = useGroups();

  const { user } = useUser();

  console.log("user", user);

  useEffect(() => {
    if (groups.length > 0 && !selectedGroup) {
      setSelectedGroup(groups[0]);
    }
  }, [groups, selectedGroup, setSelectedGroup]);

  const groupSelectOption = useMemo(() => {
    return groups.map((item) => ({
      label: item.name,
      value: item.id.toString(),
    }));
  }, [groups]);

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
                <div>
                  <Text variant={"label"} className={"text-sm"}>
                    {user?.name}
                  </Text>
                </div>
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
