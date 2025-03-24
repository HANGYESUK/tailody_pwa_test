import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toggle } from "../../common";

const meta = {
  title: "UI/Toggle", // 경로 수정
  component: Toggle,
  parameters: {
    layout: "centered",
    controls: {
      exclude: ["ref", "asChild"],
    },
  },
  tags: ["autodocs"],
  argTypes: {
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
    skeletonProps: {
      control: "object",
      description: "스켈레톤 컴포넌트에 전달할 추가 props입니다.",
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

// 활성화된 토글
export const Checked: Story = {
  args: {
    defaultChecked: true,
  },
};

// 비활성화된 토글
export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

// 비활성화되고 체크된 토글
export const DisabledChecked: Story = {
  args: {
    disabled: true,
    defaultChecked: true,
  },
};

// 로딩 상태의 토글
export const Loading: Story = {
  args: {
    isLoading: true,
  },
};

// 다양한 로딩 스타일
export const LoadingStyles: Story = {
  args: {
    isLoading: true,
  },
  render: (args) => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Toggle {...args} />
        <span className="text-sm text-gray-500">기본 로딩 상태</span>
      </div>
      <div className="flex items-center gap-4">
        <Toggle {...args} skeletonProps={{ className: "bg-blue-100" }} />
        <span className="text-sm text-gray-500">파란색 스켈레톤</span>
      </div>
      <div className="flex items-center gap-4">
        <Toggle
          {...args}
          skeletonProps={{ className: "bg-gray-100 rounded-md" }}
        />
        <span className="text-sm text-gray-500">직사각형 스켈레톤</span>
      </div>
    </div>
  ),
};

// 다양한 상태의 토글들
export const ToggleStates: Story = {
  args: {},
  render: (args) => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Toggle {...args} defaultChecked={false} />
        <span className="text-sm text-gray-500">기본 상태</span>
      </div>
      <div className="flex items-center gap-4">
        <Toggle {...args} defaultChecked={true} />
        <span className="text-sm text-gray-500">체크된 상태</span>
      </div>
      <div className="flex items-center gap-4">
        <Toggle {...args} disabled />
        <span className="text-sm text-gray-500">비활성화 상태</span>
      </div>
      <div className="flex items-center gap-4">
        <Toggle {...args} disabled defaultChecked />
        <span className="text-sm text-gray-500">비활성화 & 체크된 상태</span>
      </div>
      <div className="flex items-center gap-4">
        <Toggle {...args} isLoading />
        <span className="text-sm text-gray-500">로딩 상태</span>
      </div>
    </div>
  ),
};

// 제어 컴포넌트 예시
export const Controlled: Story = {
  args: {},
  render: (args) => {
    const [checked, setChecked] = React.useState(false);
    return (
      <div className="flex flex-col gap-4">
        <Toggle {...args} checked={checked} onCheckedChange={setChecked} />
        <span className="text-sm text-gray-500">
          현재 상태: {checked ? "ON" : "OFF"}
        </span>
      </div>
    );
  },
};

// 커스텀 스타일 예시
export const CustomStyles: Story = {
  args: {},
  render: (args) => (
    <div className="flex gap-4">
      <Toggle
        {...args}
        className="bg-blue-200 data-[state=checked]:bg-blue-600"
      />
      <Toggle
        {...args}
        className="bg-red-200 data-[state=checked]:bg-red-600"
      />
      <Toggle
        {...args}
        className="bg-green-200 data-[state=checked]:bg-green-600"
      />
    </div>
  ),
};

// 실제 사용 예시
export const RealWorldExample: Story = {
  args: {},
  render: (args) => {
    const [notifications, setNotifications] = React.useState(true);
    const [marketing, setMarketing] = React.useState(false);
    const [darkMode, setDarkMode] = React.useState(false);

    return (
      <div className="w-80 p-6 border border-gray-200 rounded-lg">
        <h3 className="text-lg font-medium mb-4">설정</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">알림</p>
              <p className="text-xs text-gray-500">앱 알림을 받습니다</p>
            </div>
            <Toggle
              {...args}
              checked={notifications}
              onCheckedChange={setNotifications}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">마케팅 수신</p>
              <p className="text-xs text-gray-500">
                마케팅 정보를 이메일로 받습니다
              </p>
            </div>
            <Toggle
              {...args}
              checked={marketing}
              onCheckedChange={setMarketing}
            />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">다크 모드</p>
              <p className="text-xs text-gray-500">어두운 테마로 전환합니다</p>
            </div>
            <Toggle
              {...args}
              checked={darkMode}
              onCheckedChange={setDarkMode}
            />
          </div>
        </div>
      </div>
    );
  },
};

// 로딩 상태의 실제 사용 예시
export const LoadingRealWorldExample: Story = {
  args: {
    isLoading: true,
  },
  render: (args) => (
    <div className="w-80 p-6 border border-gray-200 rounded-lg">
      <h3 className="text-lg font-medium mb-4">설정</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">알림</p>
            <p className="text-xs text-gray-500">앱 알림을 받습니다</p>
          </div>
          <Toggle {...args} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">마케팅 수신</p>
            <p className="text-xs text-gray-500">
              마케팅 정보를 이메일로 받습니다
            </p>
          </div>
          <Toggle {...args} />
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">다크 모드</p>
            <p className="text-xs text-gray-500">어두운 테마로 전환합니다</p>
          </div>
          <Toggle {...args} />
        </div>
      </div>
    </div>
  ),
};
