import React, { useEffect, useMemo } from "react";
import { SidebarProvider, Header, Select, Text, DefaultLayout } from "@repo/ui";
import { useHeaderStore } from "@/stores/headerStore.ts";
import SideNavbar from "@/components/common/SideNavbar.tsx";
import { useLocation } from "react-router";
import { useAllGroups } from "@/hook/useAllGroups.ts";
import getPageTitle from "@/utils/getPageTitle.ts";
import useHeader from "@/hook/useHeader.ts";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerProps = useHeaderStore((state) => state.headerData);
  const isHeaderShow = useHeaderStore((state) => state.isHeaderShow);
  const location = useLocation();

  // const { groups, selectedGroup, setSelectedGroup, getGroupById } = useAllGroups();
  //
  // useEffect(() => {
  //   if (groups.length > 0 && !selectedGroup) {
  //     setSelectedGroup(groups[0]);
  //   }
  // }, [groups, selectedGroup, setSelectedGroup]);
  //
  // const groupSelectOption = useMemo(() => {
  //   return groups.map((item) => ({
  //     label: item.name,
  //     value: item.id.toString(),
  //   }));
  // }, [groups]);
  //
  // const handleGroupChange = (value: string) => {
  //   const group = getGroupById(Number(value));
  //   setSelectedGroup(group || null);
  // };

  const isManager = useMemo(() => {
    return location.pathname.split("/")[1] === "manage";
  }, [location.pathname]);

  const pathName = useMemo(() => {
    return location.pathname.split("/")[2];
  }, [location.pathname]);

  const headerTitle = getPageTitle(isManager, pathName);

  return (
    <>
      {isManager ? (
        <DefaultLayout>
          <SidebarProvider>
            <SideNavbar />
            <div className="flex flex-col w-full h-full">
              {isHeaderShow && (
                <Header
                  variant={"desktop"}
                  title={headerTitle}
                  rightArea={
                    <div className={"flex gap-2 items-center w-full"}>
                      <div className={"flex-1"}>
                        {/*<Select*/}
                        {/*  options={groupSelectOption}*/}
                        {/*  placeholder={"그룹을 선택해주세요."}*/}
                        {/*  value={selectedGroup?.id.toString() || ""}*/}
                        {/*  onValueChange={handleGroupChange}*/}
                        {/*/>*/}
                      </div>
                      <div>
                        <Text variant={"label"} className={"text-sm"}>
                          관리자 이름
                        </Text>
                      </div>
                    </div>
                  }
                />
              )}
              <main className="flex-1 overflow-auto px-4">{children}</main>
            </div>
          </SidebarProvider>
        </DefaultLayout>
      ) : (
        <DefaultLayout>
          <div className="flex flex-col w-full h-full">
            {isHeaderShow && <Header {...headerProps} variant={"mobile"} />}
            <div className={`${isHeaderShow ? "pb-6" : ""} mx-4 h-full`}>
              {children}
            </div>
          </div>
        </DefaultLayout>
      )}
    </>
  );
}
