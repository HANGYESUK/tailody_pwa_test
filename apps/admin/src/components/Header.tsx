import HeaderLayout from "@/components/layout/HeaderLayout.tsx";
import { Text } from "../../../../packages/ui/src";
import React from "react";
import { useLocation } from "react-router";
import getPageTitle from "@/utils/getPageTitle.ts";

const Header = () => {
  const location = useLocation();

  const headerTitle = getPageTitle(location.pathname);

  return (
    <HeaderLayout
      title={headerTitle}
      rightArea={
        <Text variant={"label"} className={"text-sm"}>
          관리자 이름
        </Text>
      }
    />
  );
};

export default Header;
