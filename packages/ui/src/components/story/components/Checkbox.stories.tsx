import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from "../../common";

const meta: Meta<typeof Checkbox> = {
  title: "UI/Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
    controls: {
      exclude: ["asChild", "ref", "defaultValue"],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: "text",
      description: "체크박스에 표시될 레이블 텍스트",
    },
    iconType: {
      control: "radio",
      options: ["filled", "outline"],
      description: "체크박스 아이콘 스타일",
    },
    checked: {
      control: "boolean",
      description: "체크박스의 체크 상태",
    },
    defaultChecked: {
      control: "boolean",
      description: "체크박스의 초기 체크 상태",
    },
    disabled: {
      control: "boolean",
      description: "체크박스의 비활성화 상태",
    },
    checkBoxPosition: {
      control: "select",
      options: ["right", "left"],
      description: "체크박스 포지션",
    },
    className: {
      control: "text",
      description: "추가적인 CSS 클래스",
    },
    onCheckedChange: {
      action: "checked changed",
      description: "체크 상태 변경 시 호출되는 콜백",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: "이용약관에 동의합니다",
  },
};

export const WithLabel: Story = {
  args: {
    label: "이용약관에 동의합니다",
  },
};

export const FilledIcon: Story = {
  args: {
    label: "Filled 스타일 체크박스",
    iconType: "filled",
    defaultChecked: true,
  },
};

export const OutlineIcon: Story = {
  args: {
    label: "Outline 스타일 체크박스",
    iconType: "outline",
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    label: "비활성화된 체크박스",
    disabled: true,
  },
};

export const DisabledChecked: Story = {
  args: {
    label: "비활성화된 체크된 체크박스",
    disabled: true,
    defaultChecked: true,
  },
};

export const CheckBoxPositionLeft: Story = {
  args: {
    label: "체크박스 포지션 왼쪽",
    checkBoxPosition: "left",
  },
};

export const CustomStyle: Story = {
  args: {
    label: "커스텀 스타일 체크박스",
    className: "group-data-[state=checked]:text-purple-500",
  },
};

export const CheckboxGroup: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Checkbox label="이용약관 동의 (필수)" />
      <Checkbox label="개인정보 수집 및 이용 동의 (필수)" />
      <Checkbox label="마케팅 정보 수신 동의 (선택)" />
    </div>
  ),
};

export const InteractiveExample: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);
    return (
      <div className="space-y-4">
        <Checkbox
          label={checked ? "체크됨" : "체크되지 않음"}
          checked={checked}
          onCheckedChange={(checked) => setChecked(checked === true)}
        />
        <p className="text-sm text-gray-500">
          현재 상태: {checked ? "체크됨" : "체크되지 않음"}
        </p>
      </div>
    );
  },
};

export const DifferentSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Checkbox label="기본 크기" className="h-6 w-6" />
      <Checkbox label="작은 크기" className="h-4 w-4 [&>svg]:h-4 [&>svg]:w-4" />
      <Checkbox label="큰 크기" className="h-8 w-8 [&>svg]:h-8 [&>svg]:w-8" />
    </div>
  ),
};
