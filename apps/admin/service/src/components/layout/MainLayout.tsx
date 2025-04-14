import HeaderLayout from "./HeaderLayout.tsx";
import React, { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useNavigate } from "react-router";
import SideNavbar from "@/components/common/SideNavbar.tsx";
import { SidebarProvider } from "@repo/ui";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
      staleTime: 5 * 60 * 1000, // 5분
    },
  },
});

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === "/") {
      navigate("/user-manage");
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <SidebarProvider>
        <SideNavbar />
        <div className="flex flex-col w-full h-full ">
          <HeaderLayout
            title="사용자 관리"
            rightArea={
              <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                사용자 등록
              </button>
            }
          />
          <main className="flex-1 overflow-auto p-0">{children}</main>
        </div>
      </SidebarProvider>
    </QueryClientProvider>
  );
}
