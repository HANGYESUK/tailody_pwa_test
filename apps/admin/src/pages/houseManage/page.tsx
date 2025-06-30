import React, { useState } from "react";
import { CustomTabs, TabItem } from "../../../../../packages/ui/src";
import ProductManage from "@/pages/houseManage/product/ProductManage.tsx";
import HouseManage from "@/pages/houseManage/house/HouseManage.tsx";

const HouseManagePage = () => {
  const [activeTab, setActiveTab] = useState("productManage");

  const items: TabItem[] = [
    {
      value: "productManage",
      label: "제품관리",
      content: <ProductManage />,
    },
    {
      value: "houseManage",
      label: "하우스 관리",
      content: <HouseManage />,
    },
  ];

  return (
    <div className="flex flex-col w-full">
      <div className="p-6">
        <CustomTabs
          items={items}
          activeTab={activeTab}
          onChange={setActiveTab}
          showContent={true}
        />
      </div>
    </div>
  );
};

export default HouseManagePage;
