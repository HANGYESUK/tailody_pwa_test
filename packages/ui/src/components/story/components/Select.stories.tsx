import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "../../common";

const meta = {
  title: "UI/Select",
  component: Select,
  parameters: {
    layout: "centered",
    exclude: ["asChild", "ref"],
  },
  tags: ["autodocs"],
  argTypes: {
    placeholder: {
      control: "text",
      description: "Placeholder text",
    },
    disabled: {
      control: "boolean",
      description: "Disabled state",
    },
    value: {
      control: "text",
      description: "Selected value",
    },
    options: {
      control: "object",
      description: "Select options",
    },
    isLoading: {
      control: "boolean",
      description: "Loading state",
    },
    skeletonProps: {
      control: "object",
      description: "Customize skeleton props",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Select size",
    },
    onValueChange: { action: "value changed" },
  },
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

const demoOptions = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Orange", value: "orange" },
  { label: "Grape", value: "grape" },
  { label: "Strawberry", value: "strawberry" },
];

export const Default: Story = {
  args: {
    placeholder: "Select a fruit",
    options: demoOptions,
  },
};

export const WithValue: Story = {
  args: {
    placeholder: "Select a fruit",
    options: demoOptions,
    value: "apple",
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "Select a fruit",
    options: demoOptions,
    disabled: true,
  },
};

export const BorderNone: Story = {
  args: {
    placeholder: "Select a fruit",
    options: demoOptions,
    className: "border-none",
  },
};

// 로딩 상태 스토리 추가
export const Loading: Story = {
  args: {
    placeholder: "Select a fruit",
    options: demoOptions,
    isLoading: true,
  },
};

// 다양한 크기의 로딩 상태
export const LoadingSizes: Story = {
  args: {
    placeholder: "Select a size",
    options: demoOptions,
    isLoading: true,
  },
  render: (args) => (
    <div className="flex flex-col gap-4 w-64">
      <div>
        <h4 className="text-sm font-medium mb-1">Small</h4>
        <Select {...args} placeholder="Small select" size="sm" />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">Medium</h4>
        <Select {...args} placeholder="Medium select" size="md" />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">Large</h4>
        <Select {...args} placeholder="Large select" size="lg" />
      </div>
    </div>
  ),
};

// 커스텀 스켈레톤 스타일
export const CustomSkeletonStyles: Story = {
  args: {
    placeholder: "Custom skeleton",
    options: demoOptions,
    isLoading: true,
  },
  render: (args) => (
    <div className="flex flex-col gap-4 w-64">
      <div>
        <h4 className="text-sm font-medium mb-1">기본 로딩</h4>
        <Select {...args} placeholder="Default loading" />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">파란색 스켈레톤</h4>
        <Select
          {...args}
          placeholder="Blue skeleton"
          skeletonProps={{
            className: "bg-blue-100",
          }}
        />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">둥근 스켈레톤</h4>
        <Select
          {...args}
          placeholder="Rounded skeleton"
          skeletonProps={{
            className: "rounded-full",
          }}
        />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">그림자 효과</h4>
        <Select
          {...args}
          placeholder="Shadow effect"
          skeletonProps={{
            className: "bg-gray-100",
            style: { boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)" },
          }}
        />
      </div>
    </div>
  ),
};

// 폼에서의 활용 예시
export const FormExample: Story = {
  args: {
    placeholder: "Select an option",
    options: demoOptions,
  },
  render: (args) => (
    <div className="w-96 p-6 border border-gray-200 rounded-lg">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">사용자 프로필</h3>

        <div className="space-y-2">
          <label className="text-sm font-medium">이름</label>
          <input
            className="w-full h-12 px-3 py-2 border border-gray-100 rounded-xl"
            placeholder="홍길동"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">선호하는 과일</label>
          <Select {...args} placeholder="과일을 선택하세요" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">직업</label>
          <Select
            {...args}
            placeholder="직업을 선택하세요"
            options={[
              { label: "개발자", value: "developer" },
              { label: "디자이너", value: "designer" },
              { label: "마케터", value: "marketer" },
              { label: "기획자", value: "planner" },
            ]}
          />
        </div>
      </div>
    </div>
  ),
};

// 로딩 상태의 폼 예시
export const LoadingFormExample: Story = {
  args: {
    placeholder: "Loading example",
    options: demoOptions,
    isLoading: true,
  },
  render: (args) => (
    <div className="w-96 p-6 border border-gray-200 rounded-lg">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">사용자 프로필</h3>

        <div className="space-y-2">
          <label className="text-sm font-medium">이름</label>
          <div className="w-full h-12 bg-gray-100 animate-pulse rounded-xl" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">선호하는 과일</label>
          <Select {...args} placeholder="과일을 선택하세요" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">직업</label>
          <Select
            {...args}
            placeholder="직업을 선택하세요"
            options={[
              { label: "개발자", value: "developer" },
              { label: "디자이너", value: "designer" },
              { label: "마케터", value: "marketer" },
              { label: "기획자", value: "planner" },
            ]}
          />
        </div>
      </div>
    </div>
  ),
};
