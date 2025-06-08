import HeaderLayout from "@/components/layout/HeaderLayout.tsx";
import React, { useMemo, useEffect } from "react";
import { useLocation } from "react-router";
import getPageTitle from "@/utils/getPageTitle.ts";
import { Select, Text } from "@repo/ui";
import { useGroups } from "@/hook/useGroups.ts";

const Header = () => {
  const location = useLocation();

  const { groups, selectedGroup, setSelectedGroup, getGroupById } = useGroups();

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

  const headerTitle = getPageTitle(location.pathname);

  return (
    <HeaderLayout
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
              관리자 이름
            </Text>
          </div>
        </div>
      }
    />
  );
};

export default Header;
