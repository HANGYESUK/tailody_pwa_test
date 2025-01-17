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

// 다양한 상태의 토글들
export const ToggleStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Toggle defaultChecked={false} />
        <span className="text-sm text-gray-500">기본 상태</span>
      </div>
      <div className="flex items-center gap-4">
        <Toggle defaultChecked={true} />
        <span className="text-sm text-gray-500">체크된 상태</span>
      </div>
      <div className="flex items-center gap-4">
        <Toggle disabled />
        <span className="text-sm text-gray-500">비활성화 상태</span>
      </div>
      <div className="flex items-center gap-4">
        <Toggle disabled defaultChecked />
        <span className="text-sm text-gray-500">비활성화 & 체크된 상태</span>
      </div>
    </div>
  ),
};

// 제어 컴포넌트 예시
export const Controlled: Story = {
  render: () => {
    const [checked, setChecked] = React.useState(false);
    return (
      <div className="flex flex-col gap-4">
        <Toggle checked={checked} onCheckedChange={setChecked} />
        <span className="text-sm text-gray-500">
          현재 상태: {checked ? "ON" : "OFF"}
        </span>
      </div>
    );
  },
};

// 커스텀 스타일 예시
export const CustomStyles: Story = {
  render: () => (
    <div className="flex gap-4">
      <Toggle className="bg-blue-200 data-[state=checked]:bg-blue-600" />
      <Toggle className="bg-red-200 data-[state=checked]:bg-red-600" />
      <Toggle className="bg-green-200 data-[state=checked]:bg-green-600" />
    </div>
  ),
};
