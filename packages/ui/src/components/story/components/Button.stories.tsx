import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Menu } from "lucide-react";
import { Button } from "../../common";

// 메타데이터 구조 수정
const meta: Meta<typeof Button> = {
  title: "UI/Button",
  component: Button,
  parameters: {
    layout: "centered",
    controls: {
      exclude: ["asChild", "ref"],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "destructive",
        "outline",
        "ghost",
        "link",
        "secondary",
      ],
      description: "Button variant",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl"],
      description: "Button size",
    },
    disabled: {
      control: "boolean",
      description: "Disabled state",
    },
    hasShadow: {
      control: "boolean",
      description: "Shadow effect",
    },
    isLoading: {
      control: "boolean",
      description: "Loading state",
    },
    isProgressing: {
      control: "boolean",
      description: "Progress state",
    },
    skeletonProps: {
      control: "object",
      description: "Customize skeleton props",
    },
    onClick: { action: "clicked" },
  },
};

export default meta;

// Story 타입 정의 수정
type Story = StoryObj<typeof Button>;

// 기본 스토리
export const Default: Story = {
  args: {
    children: "Button",
    variant: "default",
    size: "md",
  },
};

export const Secondary: Story = {
  args: {
    children: "Button",
    variant: "secondary",
    size: "md",
  },
};

export const Small: Story = {
  args: {
    children: "Button",
    size: "sm",
  },
};

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <Menu className="mr-2" />
        Menu
      </>
    ),
  },
};

export const Disabled: Story = {
  args: {
    children: "Button",
    disabled: true,
  },
};

export const WithShadow: Story = {
  args: {
    children: "Button",
    hasShadow: true,
  },
};

export const Ghost: Story = {
  args: {
    children: "Button",
    variant: "ghost",
  },
};

export const Link: Story = {
  args: {
    children: "Button",
    variant: "link",
  },
};

export const Outline: Story = {
  args: {
    children: "Button",
    variant: "outline",
  },
};

export const Destructive: Story = {
  args: {
    children: "Button",
    variant: "destructive",
  },
};

// 로딩 상태 스토리 추가
export const Loading: Story = {
  args: {
    children: "Loading Button",
    isLoading: true,
  },
};

export const Progressing: Story = {
  render: () => (
    <div>
      <Button variant="destructive" isProgressing>
        Button
      </Button>
    </div>
  ),
};

// 다양한 크기의 로딩 상태 버튼
export const LoadingSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <div>
        <h4 className="text-sm font-medium mb-1">Small</h4>
        <Button size="sm" isLoading>
          Small Button
        </Button>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">Medium</h4>
        <Button size="md" isLoading>
          Medium Button
        </Button>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">Large</h4>
        <Button size="lg" isLoading>
          Large Button
        </Button>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">Extra Large</h4>
        <Button size="xl" isLoading>
          Extra Large Button
        </Button>
      </div>
    </div>
  ),
};

// 다양한 스타일의 로딩 상태 버튼
export const LoadingCustomStyles: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <div>
        <h4 className="text-sm font-medium mb-1">기본 로딩</h4>
        <Button isLoading>Default Button</Button>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">파란색 스켈레톤</h4>
        <Button
          isLoading
          skeletonProps={{
            className: "bg-blue-100",
          }}
        >
          Blue Skeleton
        </Button>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">둥근 스켈레톤</h4>
        <Button
          isLoading
          skeletonProps={{
            className: "rounded-full",
          }}
        >
          Rounded Skeleton
        </Button>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">커스텀 스타일</h4>
        <Button
          isLoading
          skeletonProps={{
            className: "bg-green-100 rounded-md",
            style: { boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" },
          }}
        >
          Custom Styling
        </Button>
      </div>
    </div>
  ),
};

// 버튼 로딩 상태 응용 예제
export const LoadingExample: Story = {
  render: () => (
    <div className="w-96 p-6 border border-gray-200 rounded-lg">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">로딩 상태 예제</h3>
        <p className="text-sm text-gray-500">
          다양한 상황에서의 버튼 로딩 상태를 보여줍니다.
        </p>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" isLoading>
            취소
          </Button>
          <Button isLoading>저장</Button>
        </div>

        <div className="pt-4">
          <Button variant="destructive" size="lg" isLoading>
            삭제하기
          </Button>
        </div>
      </div>
    </div>
  ),
};

// 버튼 그룹 예제
export const ButtonGroup: Story = {
  render: () => (
    <div className="space-y-4 w-96">
      <div className="flex gap-2">
        <Button variant="outline">취소</Button>
        <Button>확인</Button>
      </div>

      <div className="flex gap-2">
        <Button variant="outline" isLoading>
          취소
        </Button>
        <Button isLoading>확인</Button>
      </div>
    </div>
  ),
};
