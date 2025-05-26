import React from "react";
import Header from "@/components/Header.tsx";
import { SidebarProvider } from "@repo/ui";
import SideNavbar from "@/components/common/SideNavbar.tsx";
import { useIsLoggedIn } from "@/hook/useIsLoggedIn.ts";

export default function MainContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const isLogin = useIsLoggedIn();
  if (isLogin !== null && !isLogin) {
    window.location.href = "/login";
    return;
  }

  return (
    <SidebarProvider>
      <SideNavbar />
      <div className="flex flex-col w-full h-full ">
        <Header />
        <main className="flex-1 overflow-auto px-4">{children}</main>
      </div>
    </SidebarProvider>
  );
}
