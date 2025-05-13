import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { CustomTabs } from "../../common";
import { Button } from "../../common"; // 예시 컴포넌트로 가정
import { Home, Settings, User, Mail, Bell } from "lucide-react";

// TabItem 인터페이스 정의 (CustomTabs 컴포넌트에서 사용)
interface TabItem {
  value: string;
  label: string;
  content?: React.ReactNode;
}

// CustomTabsProps 인터페이스 정의
interface CustomTabsProps {
  items: TabItem[];
  activeTab?: string;
  className?: string;
  onChange?: (value: string) => void;
  showContent?: boolean;
}

const meta: Meta<typeof CustomTabs> = {
  title: "UI/Tabs",
  component: CustomTabs,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "사용자가 콘텐츠를 전환할 수 있는 탭 컴포넌트입니다.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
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
      action: "탭 변경됨",
    },
    showContent: {
      description: "탭 콘텐츠 표시 여부",
      control: "boolean",
      defaultValue: true,
    },
  },
};

export default meta;
type Story = StoryObj<typeof CustomTabs>;

// 기본 탭 항목
const defaultTabItems: TabItem[] = [
  {
    value: "tab1",
    label: "탭 1",
    content: (
      <div className="p-4 bg-white rounded-lg">탭 1의 콘텐츠입니다.</div>
    ),
  },
  {
    value: "tab2",
    label: "탭 2",
    content: (
      <div className="p-4 bg-white rounded-lg">탭 2의 콘텐츠입니다.</div>
    ),
  },
  {
    value: "tab3",
    label: "탭 3",
    content: (
      <div className="p-4 bg-white rounded-lg">탭 3의 콘텐츠입니다.</div>
    ),
  },
];

// 기본 탭
export const Default: Story = {
  args: {
    items: defaultTabItems,
    activeTab: "tab1",
    showContent: true,
  },
  parameters: {
    docs: {
      description: {
        story: "기본 탭 컴포넌트입니다.",
      },
    },
  },
};

// 상태 관리 예시를 위한 래퍼 컴포넌트
const TabsWithState = () => {
  const [activeTab, setActiveTab] = useState("dashboard");

  const items: TabItem[] = [
    {
      value: "dashboard",
      label: "대시보드",
      content: (
        <div className="p-6 bg-white rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">대시보드</h3>
          <p>대시보드 콘텐츠가 여기에 표시됩니다.</p>
        </div>
      ),
    },
    {
      value: "profile",
      label: "프로필",
      content: (
        <div className="p-6 bg-white rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">프로필</h3>
          <p>사용자 프로필 정보가 여기에 표시됩니다.</p>
        </div>
      ),
    },
    {
      value: "settings",
      label: "설정",
      content: (
        <div className="p-6 bg-white rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">설정</h3>
          <p>앱 설정을 여기서 변경할 수 있습니다.</p>
        </div>
      ),
    },
  ];

  return (
    <div className="w-[500px]">
      <CustomTabs
        items={items}
        activeTab={activeTab}
        onChange={setActiveTab}
        showContent={true}
      />
    </div>
  );
};

// 상태 관리가 있는 탭
export const WithState: Story = {
  render: () => <TabsWithState />,
  parameters: {
    docs: {
      description: {
        story: "상태 관리가 포함된 탭 예시입니다.",
      },
    },
  },
};

// 아이콘이 있는 탭 아이템
const iconTabItems: TabItem[] = [
  {
    value: "home",
    label: (
      <div className="flex items-center gap-2">
        <Home className="h-4 w-4" />
        <span>홈</span>
      </div>
    ) as unknown as string, // 타입 변환 처리
    content: <div className="p-4 bg-white rounded-lg">홈 콘텐츠입니다.</div>,
  },
  {
    value: "profile",
    label: (
      <div className="flex items-center gap-2">
        <User className="h-4 w-4" />
        <span>프로필</span>
      </div>
    ) as unknown as string, // 타입 변환 처리
    content: (
      <div className="p-4 bg-white rounded-lg">프로필 콘텐츠입니다.</div>
    ),
  },
  {
    value: "settings",
    label: (
      <div className="flex items-center gap-2">
        <Settings className="h-4 w-4" />
        <span>설정</span>
      </div>
    ) as unknown as string, // 타입 변환 처리
    content: <div className="p-4 bg-white rounded-lg">설정 콘텐츠입니다.</div>,
  },
];

// 아이콘이 있는 탭
export const WithIcons: Story = {
  args: {
    items: iconTabItems,
    activeTab: "home",
    showContent: true,
  },
  parameters: {
    docs: {
      description: {
        story: "아이콘이 포함된 탭 예시입니다.",
      },
    },
  },
};

// 복잡한 탭 콘텐츠
const complexTabItems: TabItem[] = [
  {
    value: "info",
    label: "기본 정보",
    content: (
      <div className="p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">기본 정보</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                이름
              </label>
              <input
                type="text"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                value="홍길동"
                readOnly
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                이메일
              </label>
              <input
                type="email"
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                value="hong@example.com"
                readOnly
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              주소
            </label>
            <input
              type="text"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              value="서울시 강남구"
              readOnly
            />
          </div>
        </div>
      </div>
    ),
  },
  {
    value: "notifications",
    label: "알림 설정",
    content: (
      <div className="p-6 bg-white rounded-lg border">
        <h3 className="text-lg font-semibold mb-4">알림 설정</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-gray-500" />
              <span>이메일 알림</span>
            </div>
            <div className="h-6 w-10 bg-green-500 rounded-full p-1 cursor-pointer">
              <div className="h-4 w-4 bg-white rounded-full transform translate-x-4"></div>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-gray-500" />
              <span>푸시 알림</span>
            </div>
            <div className="h-6 w-10 bg-gray-300 rounded-full p-1 cursor-pointer">
              <div className="h-4 w-4 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
];

// 복잡한 콘텐츠가 있는 탭
export const ComplexContent: Story = {
  args: {
    items: complexTabItems,
    activeTab: "info",
    showContent: true,
  },
  parameters: {
    docs: {
      description: {
        story: "복잡한 폼과 컨트롤이 포함된 탭 콘텐츠 예시입니다.",
      },
    },
  },
};

// 많은 탭이 있는 경우
const manyTabItems: TabItem[] = Array.from({ length: 6 }, (_, i) => ({
  value: `tab${i + 1}`,
  label: `탭 ${i + 1}`,
  content: (
    <div className="p-4 bg-white rounded-lg">탭 {i + 1}의 콘텐츠입니다.</div>
  ),
}));

// 많은 탭 예시
export const ManyTabs: Story = {
  args: {
    items: manyTabItems,
    activeTab: "tab1",
    showContent: true,
  },
  parameters: {
    docs: {
      description: {
        story: "여러 개의 탭이 있는 예시입니다.",
      },
    },
  },
};

// 콘텐츠 없는 탭
export const WithoutContent: Story = {
  args: {
    items: defaultTabItems,
    activeTab: "tab1",
    showContent: false,
  },
  parameters: {
    docs: {
      description: {
        story: "콘텐츠를 표시하지 않는 탭 예시입니다.",
      },
    },
  },
};

// 커스텀 스타일 탭
export const CustomStyle: Story = {
  args: {
    items: defaultTabItems,
    activeTab: "tab1",
    showContent: true,
    className: "max-w-md",
  },
  parameters: {
    docs: {
      description: {
        story: "커스텀 스타일이 적용된 탭 예시입니다.",
      },
    },
  },
};

// 대화형 탭 컴포넌트
const InteractiveTabsDemo = () => {
  const [activeTab, setActiveTab] = useState("tab1");
  const [counter, setCounter] = useState(0);

  const handleIncrement = () => {
    setCounter((prev) => prev + 1);
  };

  const tabItems: TabItem[] = [
    {
      value: "tab1",
      label: "카운터",
      content: (
        <div className="p-6 bg-white rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">카운터: {counter}</h3>
          <Button onClick={handleIncrement}>증가</Button>
        </div>
      ),
    },
    {
      value: "tab2",
      label: "현재 탭",
      content: (
        <div className="p-6 bg-white rounded-lg border">
          <p>
            현재 선택된 탭: <strong>{activeTab}</strong>
          </p>
          <div className="mt-4">
            <Button onClick={() => setActiveTab("tab1")}>탭 1로 이동</Button>
            <Button onClick={() => setActiveTab("tab3")} className="ml-2">
              탭 3으로 이동
            </Button>
          </div>
        </div>
      ),
    },
    {
      value: "tab3",
      label: "정보",
      content: (
        <div className="p-6 bg-white rounded-lg border">
          <h3 className="text-lg font-semibold mb-4">정보</h3>
          <p>이 탭은 상호작용 가능한 탭 컴포넌트를 보여줍니다.</p>
        </div>
      ),
    },
  ];

  return (
    <div className="w-[500px]">
      <CustomTabs
        items={tabItems}
        activeTab={activeTab}
        onChange={setActiveTab}
        showContent={true}
      />
    </div>
  );
};

// 대화형 탭
export const Interactive: Story = {
  render: () => <InteractiveTabsDemo />,
  parameters: {
    docs: {
      description: {
        story: "컴포넌트 상태와 상호작용하는 탭 예시입니다.",
      },
    },
  },
};
