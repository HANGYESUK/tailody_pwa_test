import type { Meta, StoryObj } from "@storybook/react";
import LoadingComponent from "../../common/loading";
import React from "react";

// 컴포넌트에서 타입을 직접 가져오는 대신 여기서 정의
type LoadingVariant = "default" | "circle" | "rotate";
type LoadingSizes = "sm" | "md" | "lg";
type LoadingColors = "primary" | "secondary" | "neutral" | "white";

// 컴포넌트의 Props 타입을 여기서 다시 정의
interface LoadingStoryProps {
  variant?: LoadingVariant;
  size?: LoadingSizes;
  color?: LoadingColors;
  text?: string;
  fullScreen?: boolean;
  className?: string;
}

const meta = {
  title: "Components/LoadingComponent",
  component: LoadingComponent,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "circle", "rotate"],
      description: "로딩 아이콘 스타일",
      table: {
        defaultValue: { summary: "default" },
      },
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      description: "로딩 아이콘 크기",
      table: {
        defaultValue: { summary: "md" },
      },
    },
    color: {
      control: { type: "select" },
      options: ["primary", "secondary", "neutral", "white"],
      description: "로딩 아이콘 색상",
      table: {
        defaultValue: { summary: "primary" },
      },
    },
    text: {
      control: "text",
      description: "로딩 중 표시될 텍스트",
    },
    fullScreen: {
      control: "boolean",
      description: "전체 화면 로딩 여부",
      table: {
        defaultValue: { summary: "false" }, // 문자열로 변경
      },
    },
    className: {
      control: "text",
      description: "추가 CSS 클래스",
    },
  },
} satisfies Meta<typeof LoadingComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 로딩 컴포넌트
export const Default: Story = {
  args: {
    variant: "default",
    size: "md",
    color: "primary",
  },
};

// 텍스트가 있는 로딩 컴포넌트
export const WithText: Story = {
  args: {
    variant: "default",
    size: "md",
    color: "primary",
    text: "로딩 중입니다...",
  },
};

// 다양한 스타일
export const Circle: Story = {
  args: {
    variant: "circle",
    size: "md",
    color: "primary",
  },
};

export const Rotate: Story = {
  args: {
    variant: "rotate",
    size: "md",
    color: "primary",
  },
};

// 다양한 크기
export const Small: Story = {
  args: {
    variant: "default",
    size: "sm",
    color: "primary",
  },
};

export const Large: Story = {
  args: {
    variant: "default",
    size: "lg",
    color: "primary",
  },
};

// 다양한 색상
export const Secondary: Story = {
  args: {
    variant: "default",
    size: "md",
    color: "secondary",
  },
};

export const Neutral: Story = {
  args: {
    variant: "default",
    size: "md",
    color: "neutral",
  },
};

export const White: Story = {
  args: {
    variant: "default",
    size: "md",
    color: "white",
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
};

// 전체 화면 예시
export const FullScreen: Story = {
  args: {
    variant: "default",
    size: "lg",
    color: "white",
    text: "데이터를 불러오는 중입니다...",
    fullScreen: true,
  },
};

// 다양한 조합 예시
export const CustomCombination: Story = {
  args: {
    variant: "circle",
    size: "lg",
    color: "secondary",
    text: "잠시만 기다려주세요...",
  },
};

// 컨텍스트 예시 (인라인 스타일)
export const InContext: Story = {
  render: () => (
    <div className="p-4 border rounded flex items-center gap-4">
      <span>데이터 로딩 중:</span>
      <LoadingComponent size="sm" />
    </div>
  ),
};

// 카드 내부 로딩 예시
export const InCard: Story = {
  render: () => (
    <div className="p-6 border rounded-lg shadow-sm w-80 h-40 flex flex-col items-center justify-center">
      <LoadingComponent text="카드 컨텐츠 로딩 중..." />
    </div>
  ),
};
