import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  Text,
  useSidebar,
} from "@repo/ui";
import { Calendar, Inbox, Settings } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";

// 사이드바 헤더 컴포넌트
const SidebarHeaderContent = () => {
  const { state } = useSidebar();
  const [fadeOut, setFadeOut] = useState(false);

  // 상태 변경 시 애니메이션 적용
  useEffect(() => {
    if (state === "collapsed") {
      setFadeOut(true);
    } else {
      setFadeOut(false);
    }
  }, [state]);

  return (
    <div className="relative flex justify-between items-center">
      <SidebarGroupLabel>
        <Text variant="label" className="text-xl font-semibold">
          프로젝트P 어드민
        </Text>
      </SidebarGroupLabel>

      <SidebarTrigger />
    </div>
  );
};

const SideNavbar = () => {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";

  const location = useLocation();

  // 메뉴 아이템 정의
  const items = [
    {
      title: "대시보드",
      url: "/home",
      icon: Inbox,
      active: location.pathname.includes("webview-manage"),
    },
    {
      title: "사용자 관리",
      url: "/user-manage",
      icon: Inbox,
      active: location.pathname.includes("webview-manage"),
    },
    {
      title: "하우스 관리",
      url: "/house-manage",
      icon: Calendar,
      active: location.pathname.includes("house-manage"),
    },
    {
      title: "알림 관리",
      url: "/notification-manage",
      icon: Settings,
      active: location.pathname.includes("notification-manage"),
    },
  ];

  return (
    <Sidebar collapsible="icon" className="h-screen border-r border-gray-200">
      <SidebarHeader className="relative">
        <SidebarHeaderContent />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-3 mt-6">
              {items.map((item) => (
                <SidebarMenuItem key={item.title} className="group">
                  <SidebarMenuButton
                    asChild
                    tooltip={item.title}
                    isActive={item.active}
                    className="py-4 px-5 text-lg font-medium hover:bg-blue-50 hover:text-blue-600 data-[active=true]:bg-blue-50 data-[active=true]:text-blue-600"
                    size="lg"
                  >
                    <a href={item.url} className="flex items-center">
                      <item.icon
                        className={`${isCollapsed ? "w-6 h-6 mx-auto" : "w-6 h-6 mr-4"} group-hover:text-blue-600 data-[active=true]:text-blue-600`}
                      />
                      <span className="group-hover:text-blue-600">
                        {item.title}
                      </span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export default SideNavbar;
