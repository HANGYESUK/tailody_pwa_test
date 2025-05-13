import React from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../../../../packages/ui/src";
import ProductManage from "@/pages/houseManage/product/ProductManage.tsx";
import HouseManage from "@/pages/houseManage/house/HouseManage.tsx";

const HouseManagePage = () => {
  return (
    <div className="flex flex-col w-full">
      <div className="p-6">
        <Tabs
          defaultValue={"productManage"}
          className={"w-full flex flex-col justify-between items-stretch"}
        >
          <div className={"w-full flex justify-start"}>
            <TabsList>
              <TabsTrigger value={"productManage"}>제품 관리</TabsTrigger>
              <TabsTrigger value={"houseManage"}>하우스 관리</TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value={"productManage"}>
            <ProductManage />
          </TabsContent>
          <TabsContent value={"houseManage"}>
            <HouseManage />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default HouseManagePage;
