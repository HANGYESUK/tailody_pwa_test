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
    isLoading: {
      control: "boolean",
      description: "체크박스의 로딩 상태",
    },
    skeletonProps: {
      control: "object",
      description: "스켈레톤 컴포넌트에 전달할 props",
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

// 로딩 상태 추가
export const Loading: Story = {
  args: {
    label: "로딩 중인 체크박스",
    isLoading: true,
  },
};

// 로딩 상태 (라벨 없음)
export const LoadingWithoutLabel: Story = {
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
      <div>
        <h4 className="text-sm font-medium mb-1">기본 로딩</h4>
        <Checkbox {...args} label="기본 로딩 스타일" />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">파란색 스켈레톤</h4>
        <Checkbox
          {...args}
          label="파란색 스켈레톤"
          skeletonProps={{ className: "bg-blue-100" }}
        />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">체크박스 왼쪽 위치</h4>
        <Checkbox
          {...args}
          label="체크박스 왼쪽 위치"
          checkBoxPosition="left"
        />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">둥근 스켈레톤</h4>
        <Checkbox
          {...args}
          label="둥근 스켈레톤"
          skeletonProps={{ className: "rounded-full" }}
        />
      </div>
    </div>
  ),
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
  args: {},
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Checkbox {...args} label="이용약관 동의 (필수)" />
      <Checkbox {...args} label="개인정보 수집 및 이용 동의 (필수)" />
      <Checkbox {...args} label="마케팅 정보 수신 동의 (선택)" />
    </div>
  ),
};

// 로딩 상태의 체크박스 그룹
export const LoadingCheckboxGroup: Story = {
  args: {
    isLoading: true,
  },
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Checkbox {...args} label="이용약관 동의 (필수)" />
      <Checkbox {...args} label="개인정보 수집 및 이용 동의 (필수)" />
      <Checkbox {...args} label="마케팅 정보 수신 동의 (선택)" />
    </div>
  ),
};

export const InteractiveExample: Story = {
  args: {},
  render: (args) => {
    const [checked, setChecked] = useState(false);
    return (
      <div className="space-y-4">
        <Checkbox
          {...args}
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
  args: {},
  render: (args) => (
    <div className="flex flex-col gap-4">
      <Checkbox {...args} label="기본 크기" className="h-6 w-6" />
      <Checkbox
        {...args}
        label="작은 크기"
        className="h-4 w-4 [&>svg]:h-4 [&>svg]:w-4"
      />
      <Checkbox
        {...args}
        label="큰 크기"
        className="h-8 w-8 [&>svg]:h-8 [&>svg]:w-8"
      />
    </div>
  ),
};

// 로딩 상태의 다양한 크기
export const LoadingDifferentSizes: Story = {
  args: {
    isLoading: true,
  },
  render: (args) => (
    <div className="flex flex-col gap-4">
      <div>
        <h4 className="text-sm font-medium mb-1">기본 크기 로딩</h4>
        <Checkbox {...args} label="기본 크기" className="h-6 w-6" />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">작은 크기 로딩</h4>
        <Checkbox
          {...args}
          label="작은 크기"
          className="h-4 w-4"
          skeletonProps={{ className: "!h-4 !w-4" }}
        />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">큰 크기 로딩</h4>
        <Checkbox
          {...args}
          label="큰 크기"
          className="h-8 w-8"
          skeletonProps={{ className: "!h-8 !w-8" }}
        />
      </div>
    </div>
  ),
};

// 실제 사용 예시 - 회원가입 폼
export const RealWorldExample: Story = {
  args: {},
  render: (args) => (
    <div className="w-96 p-6 border border-gray-200 rounded-lg">
      <h3 className="text-lg font-medium mb-4">회원가입</h3>
      <div className="space-y-4">
        <div className="space-y-4">
          <h4 className="text-sm font-medium">필수 약관 동의</h4>
          <div className="space-y-2">
            <Checkbox {...args} label="이용약관 동의 (필수)" />
            <Checkbox {...args} label="개인정보 수집 및 이용 동의 (필수)" />
            <Checkbox {...args} label="마케팅 정보 수신 동의 (선택)" />
          </div>
        </div>
        <button className="w-full h-12 bg-blue-500 text-white rounded-lg">
          가입하기
        </button>
      </div>
    </div>
  ),
};

// 로딩 상태의 실제 사용 예시
export const LoadingRealWorldExample: Story = {
  args: {
    isLoading: true,
  },
  render: (args) => (
    <div className="w-96 p-6 border border-gray-200 rounded-lg">
      <h3 className="text-lg font-medium mb-4">회원가입</h3>
      <div className="space-y-4">
        <div className="space-y-4">
          <h4 className="text-sm font-medium">필수 약관 동의</h4>
          <div className="space-y-2">
            <Checkbox {...args} label="이용약관 동의 (필수)" />
            <Checkbox {...args} label="개인정보 수집 및 이용 동의 (필수)" />
            <Checkbox {...args} label="마케팅 정보 수신 동의 (선택)" />
          </div>
        </div>
        <div className="w-full h-12 bg-gray-200 animate-pulse rounded-lg"></div>
      </div>
    </div>
  ),
};
