import React from "react";
import Header from "@/components/Header.tsx";
import { SidebarProvider } from "@repo/ui";
import SideNavbar from "@/components/common/SideNavbar.tsx";

export default function MainContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <SideNavbar />
      <div className="flex flex-col w-full h-full ">
        <Header />
        <main className="flex-1 overflow-auto p-0">{children}</main>
      </div>
    </SidebarProvider>
  );
}
