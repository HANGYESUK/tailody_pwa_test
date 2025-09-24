import {
  Paws,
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
import {
  House,
  HouseIcon,
  Inbox,
  MessageSquare,
  Timer,
  User,
} from "lucide-react";
import { useLocation } from "react-router";

// 사이드바 헤더 컴포넌트
const SidebarHeaderContent = () => {
  return (
    <div className="relative flex justify-between items-center">
      <SidebarGroupLabel>
        <Text variant="label" className="text-xl font-semibold">
          테일로디 호텔링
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
      url: "/manager/home",
      icon: Inbox,
      active: location.pathname.includes("home"),
    },
    {
      title: "사용자 관리",
      url: "/manager/user-manage",
      icon: User,
      active: location.pathname.includes("user-manage"),
    },
    {
      title: "하우스 관리",
      url: "/manager/house-manage",
      icon: HouseIcon,
      active: location.pathname.includes("house-manage"),
    },
    {
      title: "스케줄 관리",
      url: "/manager/schedule-manage",
      icon: Timer,
      active: location.pathname.includes("schedule-manage"),
    },
    {
      title: "반려동물 관리",
      url: "/manager/pet-manage",
      icon: Paws,
      active: location.pathname.includes("pet-manage"),
    },
    // {
    //   title: "요청 관리",
    //   url: "/manager/request-manage",
    //   icon: Bell,
    //   active: location.pathname.includes("request-manage"),
    // },
    {
      title: "지점정보 관리",
      url: "/manager/branchInfo-manage",
      icon: House,
      active: location.pathname.includes("branchInfo-manage"),
    },
    {
      title: "문의 관리",
      url: "/manager/chat-manage",
      icon: MessageSquare,
      active: location.pathname.includes("chat-manage"),
    },
  ];

  return (
    <Sidebar
      collapsible="icon"
      className="h-screen border-r border-gray-200 bg-white"
    >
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
