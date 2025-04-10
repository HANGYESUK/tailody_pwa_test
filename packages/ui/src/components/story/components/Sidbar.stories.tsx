import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
  SidebarSeparator,
  SidebarMenuBadge,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from "../../common";
import {
  Calendar,
  Home,
  Inbox,
  Menu,
  Package,
  Search,
  Settings,
  User,
} from "lucide-react";

// 메뉴 아이템 타입 정의
interface MenuItem {
  title: string;
  icon: React.ReactNode;
  href?: string;
  badge?: string;
  subItems?: { title: string; href: string }[];
}

// 메뉴 아이템 정의
const defaultItems: MenuItem[] = [
  {
    title: "Home",
    icon: <Home size={20} />,
    href: "#",
  },
  {
    title: "Inbox",
    icon: <Inbox size={20} />,
    href: "#",
    badge: "3",
  },
  {
    title: "Calendar",
    icon: <Calendar size={20} />,
    href: "#",
  },
  {
    title: "Products",
    icon: <Package size={20} />,
    href: "#",
    subItems: [
      { title: "All Products", href: "#/products" },
      { title: "Categories", href: "#/categories" },
      { title: "Inventory", href: "#/inventory" },
    ],
  },
  {
    title: "Search",
    icon: <Search size={20} />,
    href: "#",
  },
  {
    title: "Settings",
    icon: <Settings size={20} />,
    href: "#",
  },
];

// 세부 구현에서 필요한 타입
type SidebarDemoProps = {
  title?: string;
  variant?: "sidebar" | "floating" | "inset";
  collapsible?: "offcanvas" | "icon" | "none";
  side?: "left" | "right";
  defaultOpen?: boolean;
  isMobile?: boolean;
  showFooter?: boolean;
};

const SidebarHeaderContent = ({
  title = "프로젝트P 어드민",
}: {
  title?: string;
}) => {
  const state = "expanded" as const;

  return (
    <div className="relative flex justify-between items-center">
      {/* 확장 상태일 때는 타이틀 표시 */}
      <div className={`transition-all duration-200 ease-in-out`}>
        <SidebarGroupLabel>{title}</SidebarGroupLabel>
      </div>

      {/* 축소 상태일 때는 중앙에 햄버거 아이콘 표시 */}
      <div
        className={`absolute left-1/2 -translate-x-1/2 transition-all duration-200`}
      >
        <Menu size={20} />
      </div>

      {/* 사이드바 토글 버튼 */}
      <SidebarTrigger />
    </div>
  );
};

// 데모 사이드바 컴포넌트
const SidebarDemo = ({
  title = "프로젝트P 어드민",
  variant = "sidebar",
  collapsible = "icon",
  side = "left",
  defaultOpen = true,
  isMobile = false,
  showFooter = true,
}: SidebarDemoProps) => {
  // 열린 서브메뉴를 추적하기 위한 상태
  const [openSubMenus, setOpenSubMenus] = React.useState<
    Record<string, boolean>
  >({});

  // 서브메뉴 토글 핸들러
  const toggleSubMenu = (title: string) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <div className="h-[600px] flex border border-gray-200 rounded-lg overflow-hidden">
      <SidebarProvider defaultOpen={defaultOpen} isMobile={isMobile}>
        <Sidebar side={side} variant={variant} collapsible={collapsible}>
          <SidebarHeader className="relative">
            <SidebarHeaderContent title={title} />
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>메인 메뉴</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {defaultItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      {item.subItems ? (
                        <>
                          <SidebarMenuButton
                            tooltip={item.title}
                            onClick={() => toggleSubMenu(item.title)}
                          >
                            {item.icon}
                            <span>{item.title}</span>
                            {item.subItems && (
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className={`ml-auto transform transition-transform ${
                                  openSubMenus[item.title] ? "rotate-180" : ""
                                }`}
                              >
                                <path
                                  d="M4 6L8 10L12 6"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </SidebarMenuButton>

                          {item.badge && (
                            <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                          )}

                          {openSubMenus[item.title] && item.subItems && (
                            <SidebarMenuSub>
                              {item.subItems.map((subItem) => (
                                <SidebarMenuSubItem key={subItem.title}>
                                  <SidebarMenuSubButton href={subItem.href}>
                                    <span>{subItem.title}</span>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              ))}
                            </SidebarMenuSub>
                          )}
                        </>
                      ) : (
                        <>
                          {/* href 속성을 직접 전달하지 않고 onClick을 통해 처리 */}
                          <SidebarMenuButton
                            tooltip={item.title}
                            onClick={() => {
                              if (item.href) {
                                window.location.href = item.href;
                              }
                            }}
                          >
                            {item.icon}
                            <span>{item.title}</span>
                          </SidebarMenuButton>

                          {item.badge && (
                            <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                          )}
                        </>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarSeparator />

            <SidebarGroup>
              <SidebarGroupLabel>사용자</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton tooltip="사용자 프로필">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                        <User size={16} />
                      </div>
                      <span>관리자</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          {showFooter && (
            <SidebarFooter className="border-t border-sidebar-border p-4">
              <div className="flex items-center justify-between text-xs text-sidebar-foreground/70">
                <span>v1.0.0</span>
                <span>© 2025</span>
              </div>
            </SidebarFooter>
          )}
        </Sidebar>

        <div className="flex-1 bg-gray-50 p-6">
          <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
            <h1 className="text-xl font-semibold mb-4">메인 콘텐츠 영역</h1>
            <p className="text-gray-600">
              사이드바 옆에 표시되는 콘텐츠 영역입니다.
            </p>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
};

const meta = {
  title: "UI/Sidebar",
  component: SidebarDemo,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "다양한 구성과 스타일로 사용할 수 있는 사이드바 컴포넌트입니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "사이드바 제목",
      defaultValue: "프로젝트P 어드민",
    },
    variant: {
      control: "select",
      options: ["sidebar", "floating", "inset"],
      description: "사이드바 스타일 변형",
      defaultValue: "sidebar",
    },
    collapsible: {
      control: "select",
      options: ["offcanvas", "icon", "none"],
      description: "사이드바 축소 방식",
      defaultValue: "icon",
    },
    side: {
      control: "radio",
      options: ["left", "right"],
      description: "사이드바 위치",
      defaultValue: "left",
    },
    defaultOpen: {
      control: "boolean",
      description: "기본 열림 상태",
      defaultValue: true,
    },
    isMobile: {
      control: "boolean",
      description: "모바일 모드",
      defaultValue: false,
    },
    showFooter: {
      control: "boolean",
      description: "푸터 표시 여부",
      defaultValue: true,
    },
  },
} satisfies Meta<typeof SidebarDemo>;

export default meta;
type Story = StoryObj<typeof SidebarDemo>;

// 기본 사이드바
export const Default: Story = {
  args: {
    title: "프로젝트P 어드민",
    variant: "sidebar",
    collapsible: "icon",
    side: "left",
    defaultOpen: true,
    isMobile: false,
    showFooter: true,
  },
  parameters: {
    docs: {
      description: {
        story:
          "기본 사이드바입니다. 아이콘 모드로 축소 가능하며, 왼쪽에 위치합니다.",
      },
    },
  },
};

// 플로팅 스타일 사이드바
export const FloatingVariant: Story = {
  args: {
    title: "플로팅 사이드바",
    variant: "floating",
    collapsible: "icon",
    side: "left",
  },
  parameters: {
    docs: {
      description: {
        story: "둥근 모서리와 그림자가 있는 플로팅 스타일의 사이드바입니다.",
      },
    },
  },
};

// 인셋 스타일 사이드바
export const InsetVariant: Story = {
  args: {
    title: "인셋 사이드바",
    variant: "inset",
    collapsible: "icon",
    side: "left",
  },
  parameters: {
    docs: {
      description: {
        story:
          "인셋 스타일의 사이드바입니다. 주변 컨텐츠가 마진을 가지며 표시됩니다.",
      },
    },
  },
};

// 오른쪽 위치 사이드바
export const RightSidebar: Story = {
  args: {
    title: "오른쪽 사이드바",
    variant: "sidebar",
    side: "right",
  },
  parameters: {
    docs: {
      description: {
        story: "오른쪽에 위치한 사이드바입니다.",
      },
    },
  },
};

// 완전히 사라지는 사이드바
export const OffcanvasSidebar: Story = {
  args: {
    title: "오프캔버스 사이드바",
    collapsible: "offcanvas",
  },
  parameters: {
    docs: {
      description: {
        story: "축소 시 완전히 사라지는 오프캔버스 스타일의 사이드바입니다.",
      },
    },
  },
};

// 축소 불가능 사이드바
export const NonCollapsibleSidebar: Story = {
  args: {
    title: "고정 사이드바",
    collapsible: "none",
  },
  parameters: {
    docs: {
      description: {
        story: "축소할 수 없는 고정 사이드바입니다.",
      },
    },
  },
};

// 축소된 상태로 시작하는 사이드바
export const CollapsedByDefault: Story = {
  args: {
    title: "기본 축소 사이드바",
    defaultOpen: false,
  },
  parameters: {
    docs: {
      description: {
        story: "기본적으로 축소된 상태로 시작하는 사이드바입니다.",
      },
    },
  },
};

// 모바일 사이드바
export const MobileSidebar: Story = {
  args: {
    title: "모바일 사이드바",
    isMobile: true,
  },
  parameters: {
    docs: {
      description: {
        story: "모바일 화면에 최적화된 사이드바입니다. 시트 형태로 표시됩니다.",
      },
    },
  },
};

// 푸터 없는 사이드바
export const WithoutFooter: Story = {
  args: {
    title: "푸터 없는 사이드바",
    showFooter: false,
  },
  parameters: {
    docs: {
      description: {
        story: "푸터가 없는 사이드바입니다.",
      },
    },
  },
};
