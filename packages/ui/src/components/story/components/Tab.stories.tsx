import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CustomTabs, type TabItem } from "../../common/tabs"; // 정확한 경로로 수정
import {
  Home,
  Settings,
  User,
  Mail,
  Bell,
  FileText,
  Search,
  Building,
  Package,
  CreditCard,
} from "lucide-react";

// Button 컴포넌트 간단히 정의 (실제 프로젝트에서는 import 사용)
const Button = ({
  children,
  onClick,
  size = "md",
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "outline";
  className?: string;
}) => {
  const sizeClasses = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2",
    lg: "px-6 py-3 text-lg",
  };

  const variantClasses = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50",
  };

  return (
    <button
      onClick={onClick}
      className={`rounded-md font-medium transition-colors ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

// 기본 탭 항목 (이미지와 동일한 스타일)
const koreanTabItems: TabItem[] = [
  {
    value: "all",
    label: "전체 보기",
    content: (
      <div className="p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">전체 보기</h3>
        <p className="text-gray-600">모든 항목을 표시합니다.</p>
      </div>
    ),
  },
  {
    value: "square",
    label: "스퀘어만 보기",
    content: (
      <div className="p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">스퀘어만 보기</h3>
        <p className="text-gray-600">스퀘어 항목만 필터링하여 표시합니다.</p>
      </div>
    ),
  },
  {
    value: "premium",
    label: "프리미엄만 보기",
    content: (
      <div className="p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">프리미엄만 보기</h3>
        <p className="text-gray-600">프리미엄 항목만 필터링하여 표시합니다.</p>
      </div>
    ),
  },
];

const meta: Meta<typeof CustomTabs> = {
  title: "UI/Tabs",
  component: CustomTabs,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "다양한 스타일과 기능을 지원하는 탭 컴포넌트입니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "outline",
        "ghost",
        "underline",
        "pills",
        "buttons",
        "breadcrumb",
      ],
      description: "탭 스타일 변형",
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl"],
      description: "탭 크기",
    },
    items: {
      description: "탭 항목 배열",
    },
    activeTab: {
      description: "현재 활성화된 탭의 값",
      control: "text",
    },
    className: {
      description: "커스텀 CSS 클래스",
      control: "text",
    },
    onChange: {
      description: "탭 변경 시 호출되는 콜백 함수",
      action: "changed",
    },
    showContent: {
      description: "탭 콘텐츠 표시 여부",
      control: "boolean",
    },
    fullWidth: {
      description: "전체 너비 사용 여부",
      control: "boolean",
    },
    showSeparator: {
      description: "구분선 표시 여부 (breadcrumb 스타일)",
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof CustomTabs>;

// 브레드크럼 스타일 탭 (이미지 하단과 동일)
const breadcrumbTabItems: TabItem[] = [
  {
    value: "home",
    label: "전체 보기",
    icon: <Home className="h-4 w-4" />,
    content: (
      <div className="p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">홈</h3>
        <p className="text-gray-600">메인 대시보드입니다.</p>
      </div>
    ),
  },
  {
    value: "square",
    label: "스퀘어만 보기",
    content: (
      <div className="p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">스퀘어 섹션</h3>
        <p className="text-gray-600">스퀘어 관련 콘텐츠를 표시합니다.</p>
      </div>
    ),
  },
  {
    value: "premium",
    label: "프리미엄만 보기",
    content: (
      <div className="p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">프리미엄 섹션</h3>
        <p className="text-gray-600">프리미엄 전용 콘텐츠입니다.</p>
      </div>
    ),
  },
];

// 기본 스타일 (이미지 상단)
export const DefaultStyle: Story = {
  args: {
    items: koreanTabItems,
    activeTab: "all",
    showContent: true,
    variant: "default",
    size: "md",
  },
};

// 브레드크럼 스타일 (이미지 하단)
export const BreadcrumbStyle: Story = {
  args: {
    items: breadcrumbTabItems,
    activeTab: "home",
    showContent: true,
    variant: "breadcrumb",
    size: "md",
    showSeparator: true,
  },
};

// 상태 관리가 있는 기본 스타일
export const DefaultWithState: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("all");

    return (
      <div className="w-[400px]">
        <CustomTabs
          items={koreanTabItems}
          activeTab={activeTab}
          onChange={setActiveTab}
          showContent={true}
          variant="default"
        />
      </div>
    );
  },
};

// 상태 관리가 있는 브레드크럼 스타일
export const BreadcrumbWithState: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("home");

    return (
      <div className="w-[500px]">
        <CustomTabs
          items={breadcrumbTabItems}
          activeTab={activeTab}
          onChange={setActiveTab}
          showContent={true}
          variant="breadcrumb"
          showSeparator={true}
        />
      </div>
    );
  },
};

// 다양한 아이콘 탭
const iconTabItems: TabItem[] = [
  {
    value: "dashboard",
    label: "대시보드",
    icon: <Home className="h-4 w-4" />,
    content: (
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-4">대시보드</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600">총 사용자</p>
            <p className="text-2xl font-bold">1,234</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-gray-600">활성 사용자</p>
            <p className="text-2xl font-bold">892</p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-gray-600">신규 가입</p>
            <p className="text-2xl font-bold">45</p>
          </div>
        </div>
      </div>
    ),
  },
  {
    value: "users",
    label: "사용자",
    icon: <User className="h-4 w-4" />,
    badge: "12",
    content: (
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-4">사용자 관리</h3>
        <p className="text-gray-600">사용자 목록과 권한을 관리합니다.</p>
      </div>
    ),
  },
  {
    value: "settings",
    label: "설정",
    icon: <Settings className="h-4 w-4" />,
    content: (
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-4">시스템 설정</h3>
        <p className="text-gray-600">애플리케이션 설정을 구성합니다.</p>
      </div>
    ),
  },
];

export const WithIconsAndBadges: Story = {
  args: {
    items: iconTabItems,
    activeTab: "dashboard",
    showContent: true,
    variant: "default",
  },
};

// 다양한 Variant 예시
const variantItems: TabItem[] = [
  {
    value: "tab1",
    label: "첫 번째",
    content: <div className="p-4">첫 번째 탭 콘텐츠</div>,
  },
  {
    value: "tab2",
    label: "두 번째",
    content: <div className="p-4">두 번째 탭 콘텐츠</div>,
  },
  {
    value: "tab3",
    label: "세 번째",
    content: <div className="p-4">세 번째 탭 콘텐츠</div>,
  },
];

export const OutlineVariant: Story = {
  args: {
    items: variantItems,
    variant: "outline",
    activeTab: "tab1",
  },
};

export const GhostVariant: Story = {
  args: {
    items: variantItems,
    variant: "ghost",
    activeTab: "tab1",
  },
};

export const UnderlineVariant: Story = {
  args: {
    items: variantItems,
    variant: "underline",
    activeTab: "tab1",
  },
};

export const PillsVariant: Story = {
  args: {
    items: variantItems,
    variant: "pills",
    activeTab: "tab1",
  },
};

export const ButtonsVariant: Story = {
  args: {
    items: variantItems,
    variant: "buttons",
    activeTab: "tab1",
  },
};

// 크기 변형
export const ExtraSmallSize: Story = {
  args: {
    items: koreanTabItems,
    size: "xs",
    activeTab: "all",
  },
};

export const SmallSize: Story = {
  args: {
    items: koreanTabItems,
    size: "sm",
    activeTab: "all",
  },
};

export const LargeSize: Story = {
  args: {
    items: koreanTabItems,
    size: "lg",
    activeTab: "all",
  },
};

export const ExtraLargeSize: Story = {
  args: {
    items: koreanTabItems,
    size: "xl",
    activeTab: "all",
  },
};

// 복잡한 실제 사용 예시
export const ComplexApplication: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("orders");

    const complexItems: TabItem[] = [
      {
        value: "orders",
        label: "주문 관리",
        icon: <Package className="h-4 w-4" />,
        badge: "5",
        content: (
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">최근 주문</h3>
              <Button size="sm">새 주문</Button>
            </div>
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="p-4 bg-gray-50 rounded-lg flex justify-between items-center"
                >
                  <div>
                    <p className="font-medium">주문 #{1000 + i}</p>
                    <p className="text-sm text-gray-600">
                      2024.01.{10 + i} 14:30
                    </p>
                  </div>
                  <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-sm">
                    처리중
                  </span>
                </div>
              ))}
            </div>
          </div>
        ),
      },
      {
        value: "products",
        label: "상품 관리",
        icon: <Building className="h-4 w-4" />,
        content: (
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">상품 목록</h3>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="p-4 border rounded-lg">
                  <div className="h-20 bg-gray-100 rounded mb-2"></div>
                  <p className="font-medium">상품 {i}</p>
                  <p className="text-sm text-gray-600">₩{i * 10000}</p>
                </div>
              ))}
            </div>
          </div>
        ),
      },
      {
        value: "customers",
        label: "고객 관리",
        icon: <User className="h-4 w-4" />,
        badge: "128",
        content: (
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">고객 목록</h3>
            <div className="space-y-2">
              {["김철수", "이영희", "박민수"].map((name) => (
                <div
                  key={name}
                  className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded"
                >
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    {name[0]}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{name}</p>
                    <p className="text-sm text-gray-600">최근 구매: 3일 전</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ),
      },
      {
        value: "payments",
        label: "결제",
        icon: <CreditCard className="h-4 w-4" />,
        content: (
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">결제 내역</h3>
            <p className="text-gray-600">
              최근 30일간의 결제 내역을 표시합니다.
            </p>
          </div>
        ),
      },
    ];

    return (
      <div className="w-[700px] bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-bold mb-4">관리자 대시보드</h2>
        <CustomTabs
          items={complexItems}
          activeTab={activeTab}
          onChange={setActiveTab}
          variant="default"
          size="md"
        />
      </div>
    );
  },
};

// 세로 방향 탭
export const VerticalOrientation: Story = {
  args: {
    items: iconTabItems,
    orientation: "vertical",
    activeTab: "dashboard",
    variant: "default",
  },
};

// 비활성화된 탭
const disabledTabItems: TabItem[] = [
  {
    value: "active1",
    label: "활성 탭 1",
    content: <div className="p-6">이 탭은 활성화되어 있습니다.</div>,
  },
  {
    value: "disabled",
    label: "비활성 탭",
    disabled: true,
    content: <div className="p-6">이 콘텐츠는 표시되지 않습니다.</div>,
  },
  {
    value: "active2",
    label: "활성 탭 2",
    content: <div className="p-6">이 탭도 활성화되어 있습니다.</div>,
  },
];

export const WithDisabledTabs: Story = {
  args: {
    items: disabledTabItems,
    activeTab: "active1",
    variant: "default",
  },
};

// 전체 너비 탭
export const FullWidthTabs: Story = {
  args: {
    items: koreanTabItems,
    activeTab: "all",
    fullWidth: true,
    variant: "default",
  },
};

// 많은 탭 스크롤
const manyTabItems: TabItem[] = Array.from({ length: 10 }, (_, i) => ({
  value: `tab${i + 1}`,
  label: `탭 ${i + 1}`,
  content: (
    <div className="p-6 bg-white rounded-lg border">
      <h3 className="text-lg font-semibold mb-2">탭 {i + 1}</h3>
      <p className="text-gray-600">탭 {i + 1}의 콘텐츠입니다.</p>
    </div>
  ),
}));

export const ManyTabs: Story = {
  args: {
    items: manyTabItems,
    activeTab: "tab1",
    variant: "default",
  },
};

// 콘텐츠 없는 탭 (네비게이션 용도)
export const NavigationOnly: Story = {
  render: () => {
    const [activeTab, setActiveTab] = useState("home");

    const handleTabChange = (value: string) => {
      setActiveTab(value);
      console.log(`Navigate to: ${value}`);
    };

    const navItems: TabItem[] = [
      {
        value: "home",
        label: "홈",
        icon: <Home className="h-4 w-4" />,
      },
      {
        value: "search",
        label: "검색",
        icon: <Search className="h-4 w-4" />,
      },
      {
        value: "documents",
        label: "문서",
        icon: <FileText className="h-4 w-4" />,
      },
      {
        value: "settings",
        label: "설정",
        icon: <Settings className="h-4 w-4" />,
      },
    ];

    return (
      <div className="w-[500px]">
        <CustomTabs
          items={navItems}
          activeTab={activeTab}
          onChange={handleTabChange}
          showContent={false}
          variant="default"
        />
        <div className="mt-4 p-6 bg-gray-50 rounded-lg">
          <p className="text-gray-600">
            선택된 페이지: <strong>{activeTab}</strong>
          </p>
          <p className="text-sm text-gray-500 mt-2">
            실제 애플리케이션에서는 라우터와 연동하여 페이지를 전환합니다.
          </p>
        </div>
      </div>
    );
  },
};
