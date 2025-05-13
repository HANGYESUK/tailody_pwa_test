import React, { useEffect } from "react";
import SideNavbar from "@/components/common/SideNavbar.tsx";
import { SidebarProvider } from "../../../packages/ui/src";
import Header from "@/components/Header.tsx";
import { useLocation, useNavigate } from "react-router";

export default function MainContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === "/") {
      navigate("/user-manage");
    }
  }, []);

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
