import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toggle } from "../../common";
import { Calendar, Home, Bell, Settings, User, Heart } from "lucide-react";

const meta = {
  title: "UI/Toggle",
  component: Toggle,
  parameters: {
    layout: "centered",
    controls: {
      exclude: ["ref", "asChild"],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "success", "warning", "danger", "blue", "custom"],
      description: "토글의 색상 변형을 선택합니다.",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl"],
      description: "토글의 크기를 선택합니다.",
    },
    checked: {
      control: "boolean",
      description: "토글의 체크 상태를 제어합니다.",
    },
    defaultChecked: {
      control: "boolean",
      description: "토글의 초기 체크 상태를 설정합니다.",
    },
    disabled: {
      control: "boolean",
      description: "토글의 비활성화 상태를 제어합니다.",
    },
    isLoading: {
      control: "boolean",
      description: "토글의 로딩 상태를 제어합니다.",
    },
    checkedColor: {
      control: "color",
      description: "커스텀 체크 상태 색상 (variant='custom'일 때)",
    },
    uncheckedColor: {
      control: "color",
      description: "커스텀 체크되지 않은 상태 색상 (variant='custom'일 때)",
    },
    thumbColor: {
      control: "color",
      description: "썸(버튼) 커스텀 색상",
    },
    onCheckedChange: {
      action: "checked changed",
      description: "토글 상태가 변경될 때 호출되는 콜백함수입니다.",
    },
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 토글
export const Default: Story = {
  args: {
    defaultChecked: false,
  },
};

// 체크된 상태
export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
};

// 모든 크기 비교
export const AllSizes: Story = {
  args: {
    defaultChecked: true,
  },
  render: (args) => (
    <div className="flex items-center gap-6">
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} size="sm" />
        <span className="text-xs text-gray-500">Small</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} size="md" />
        <span className="text-xs text-gray-500">Medium</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} size="lg" />
        <span className="text-xs text-gray-500">Large</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} size="xl" />
        <span className="text-xs text-gray-500">XLarge</span>
      </div>
    </div>
  ),
};

// 모든 색상 변형
export const AllVariants: Story = {
  args: {
    defaultChecked: true,
    size: "lg",
  },
  render: (args) => (
    <div className="grid grid-cols-3 gap-4">
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} variant="default" />
        <span className="text-sm text-gray-600">Default</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} variant="success" />
        <span className="text-sm text-gray-600">Success</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} variant="warning" />
        <span className="text-sm text-gray-600">Warning</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} variant="danger" />
        <span className="text-sm text-gray-600">Danger</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} variant="blue" />
        <span className="text-sm text-gray-600">Blue</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle
          {...args}
          variant="custom"
          checkedColor="#8B5CF6"
          uncheckedColor="#E5E7EB"
        />
        <span className="text-sm text-gray-600">Custom</span>
      </div>
    </div>
  ),
};

// 아이콘이 있는 토글
export const WithIcons: Story = {
  args: {
    defaultChecked: false,
    size: "lg",
    variant: "blue",
  },
  render: (args) => (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Toggle
          {...args}
          checkedIcon={<Calendar className="w-4 h-4 text-white" />}
          uncheckedIcon={<Home className="w-4 h-4 text-gray-500" />}
        />
        <span className="text-sm text-gray-600">Calendar / Home</span>
      </div>
      <div className="flex items-center gap-4">
        <Toggle
          {...args}
          variant="success"
          checkedIcon={<Heart className="w-4 h-4 text-white" />}
          uncheckedIcon={<Heart className="w-4 h-4 text-gray-400" />}
        />
        <span className="text-sm text-gray-600">Heart (Filled/Outline)</span>
      </div>
      <div className="flex items-center gap-4">
        <Toggle
          {...args}
          variant="warning"
          checkedIcon={<Bell className="w-4 h-4 text-white" />}
          uncheckedIcon={<Bell className="w-4 h-4 text-gray-400" />}
        />
        <span className="text-sm text-gray-600">Notification Bell</span>
      </div>
    </div>
  ),
};

// 커스텀 색상 토글
export const CustomColors: Story = {
  args: {
    variant: "custom",
    defaultChecked: true,
    size: "lg",
  },
  render: (args) => (
    <div className="grid grid-cols-2 gap-6">
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} checkedColor="#8B5CF6" uncheckedColor="#E5E7EB" />
        <span className="text-sm text-gray-600">Purple Theme</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle
          {...args}
          checkedColor="#F59E0B"
          uncheckedColor="#F3F4F6"
          thumbColor="#FFFFFF"
        />
        <span className="text-sm text-gray-600">Orange Theme</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle
          {...args}
          checkedColor="#EC4899"
          uncheckedColor="#E5E7EB"
          checkedIcon={<Heart className="w-4 h-4 text-white" />}
        />
        <span className="text-sm text-gray-600">Pink with Icon</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle
          {...args}
          checkedColor="#059669"
          uncheckedColor="#D1D5DB"
          thumbColor="#F9FAFB"
        />
        <span className="text-sm text-gray-600">Green Theme</span>
      </div>
    </div>
  ),
};

// 비활성화 상태
export const Disabled: Story = {
  args: {
    disabled: true,
    size: "lg",
  },
  render: (args) => (
    <div className="flex gap-6">
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} defaultChecked={false} />
        <span className="text-sm text-gray-500">Disabled Off</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} defaultChecked={true} />
        <span className="text-sm text-gray-500">Disabled On</span>
      </div>
    </div>
  ),
};

// 로딩 상태
export const Loading: Story = {
  args: {
    isLoading: true,
  },
  render: (args) => (
    <div className="flex items-center gap-6">
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} size="sm" />
        <span className="text-xs text-gray-500">Small</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} size="md" />
        <span className="text-xs text-gray-500">Medium</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} size="lg" />
        <span className="text-xs text-gray-500">Large</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <Toggle {...args} size="xl" />
        <span className="text-xs text-gray-500">XLarge</span>
      </div>
    </div>
  ),
};

// 제어된 컴포넌트
export const Controlled: Story = {
  args: {
    variant: "blue",
    size: "lg",
  },
  render: (args) => {
    const [checked, setChecked] = React.useState(false);
    return (
      <div className="flex flex-col items-center gap-4">
        <Toggle
          {...args}
          checked={checked}
          onCheckedChange={setChecked}
          checkedIcon={<Settings className="w-4 h-4 text-blue-500" />}
          uncheckedIcon={<Settings className="w-4 h-4 text-gray-400" />}
        />
        <div className="text-center">
          <p className="text-sm text-gray-600">
            현재 상태: {checked ? "ON" : "OFF"}
          </p>
          <button
            onClick={() => setChecked(!checked)}
            className="mt-2 px-3 py-1 text-xs bg-gray-100 rounded hover:bg-gray-200"
          >
            토글 상태 변경
          </button>
        </div>
      </div>
    );
  },
};

// 실제 사용 예시 - 설정 패널
export const SettingsPanel: Story = {
  args: {},
  render: (args) => {
    const [notifications, setNotifications] = React.useState(true);
    const [marketing, setMarketing] = React.useState(false);
    const [darkMode, setDarkMode] = React.useState(false);
    const [autoSave, setAutoSave] = React.useState(true);

    return (
      <div className="w-80 p-6 border border-gray-200 rounded-lg bg-white">
        <h3 className="text-lg font-semibold mb-4 text-gray-900">앱 설정</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">알림</p>
                <p className="text-xs text-gray-500">푸시 알림을 받습니다</p>
              </div>
            </div>
            <Toggle
              {...args}
              variant="blue"
              size="md"
              checked={notifications}
              onCheckedChange={setNotifications}
              checkedIcon={<Bell className="w-3 h-3 text-white" />}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">마케팅 수신</p>
                <p className="text-xs text-gray-500">
                  프로모션 정보를 받습니다
                </p>
              </div>
            </div>
            <Toggle
              {...args}
              variant="success"
              size="md"
              checked={marketing}
              onCheckedChange={setMarketing}
              checkedIcon={<Heart className="w-3 h-3 text-white" />}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <User className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">다크 모드</p>
                <p className="text-xs text-gray-500">
                  어두운 테마를 사용합니다
                </p>
              </div>
            </div>
            <Toggle
              {...args}
              variant="custom"
              checkedColor="#374151"
              uncheckedColor="#E5E7EB"
              size="md"
              checked={darkMode}
              onCheckedChange={setDarkMode}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Settings className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-900">자동 저장</p>
                <p className="text-xs text-gray-500">
                  변경사항을 자동으로 저장합니다
                </p>
              </div>
            </div>
            <Toggle
              {...args}
              variant="warning"
              size="md"
              checked={autoSave}
              onCheckedChange={setAutoSave}
              checkedIcon={<Settings className="w-3 h-3 text-white" />}
            />
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            현재 설정: 알림 {notifications ? "ON" : "OFF"}, 마케팅{" "}
            {marketing ? "ON" : "OFF"}, 다크모드 {darkMode ? "ON" : "OFF"},
            자동저장 {autoSave ? "ON" : "OFF"}
          </p>
        </div>
      </div>
    );
  },
};

// 로딩 상태의 실제 사용 예시
export const LoadingSettingsPanel: Story = {
  args: {
    isLoading: true,
  },
  render: (args) => (
    <div className="w-80 p-6 border border-gray-200 rounded-lg bg-white">
      <h3 className="text-lg font-semibold mb-4 text-gray-900">
        설정 로딩 중...
      </h3>
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 bg-gray-200 rounded animate-pulse" />
              <div>
                <div className="h-4 w-20 bg-gray-200 rounded animate-pulse mb-1" />
                <div className="h-3 w-32 bg-gray-100 rounded animate-pulse" />
              </div>
            </div>
            <Toggle {...args} size="md" />
          </div>
        ))}
      </div>
    </div>
  ),
};

// 다양한 크기와 아이콘 조합
export const IconSizeCombinations: Story = {
  args: {
    defaultChecked: true,
  },
  render: (args) => (
    <div className="grid grid-cols-4 gap-6">
      <div className="flex flex-col items-center gap-2">
        <Toggle
          {...args}
          size="sm"
          variant="blue"
          checkedIcon={<Calendar className="w-2 h-2 text-white" />}
          uncheckedIcon={<Home className="w-2 h-2 text-gray-500" />}
        />
        <span className="text-xs text-gray-500">Small + Icon</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <Toggle
          {...args}
          size="md"
          variant="success"
          checkedIcon={<Heart className="w-3 h-3 text-white" />}
          uncheckedIcon={<Heart className="w-3 h-3 text-gray-400" />}
        />
        <span className="text-xs text-gray-500">Medium + Icon</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <Toggle
          {...args}
          size="lg"
          variant="warning"
          checkedIcon={<Bell className="w-4 h-4 text-white" />}
          uncheckedIcon={<Bell className="w-4 h-4 text-gray-400" />}
        />
        <span className="text-xs text-gray-500">Large + Icon</span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <Toggle
          {...args}
          size="xl"
          variant="danger"
          checkedIcon={<Settings className="w-5 h-5 text-white" />}
          uncheckedIcon={<Settings className="w-5 h-5 text-gray-400" />}
        />
        <span className="text-xs text-gray-500">XLarge + Icon</span>
      </div>
    </div>
  ),
};
