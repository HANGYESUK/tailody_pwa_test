import HeaderLayout from "@/components/layout/HeaderLayout.tsx";
import React, { useState } from "react";
import { useLocation } from "react-router";
import getPageTitle from "@/utils/getPageTitle.ts";
import { Select, Text } from "@repo/ui";

const genderOptions: {
  label: string;
  value: string;
}[] = [
  {
    label: "그룹1",
    value: "Group1",
  },
  {
    label: "그룹2",
    value: "Group2",
  },
  {
    label: "그룹3",
    value: "Group3",
  },
];
const Header = () => {
  const location = useLocation();
  const [selectedGroup, setSelectedGroup] = useState<string>(
    genderOptions[0].value,
  );

  const headerTitle = getPageTitle(location.pathname);

  return (
    <HeaderLayout
      title={headerTitle}
      rightArea={
        <div className={"flex gap-2 items-center w-full"}>
          <div className={"flex-1"}>
            <Select
              options={genderOptions}
              placeholder={"성별 선택해주세요."}
              value={selectedGroup}
              onValueChange={(value) => setSelectedGroup(value)}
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
