import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox, Input, Text } from "../../common";

const meta: Meta<typeof Text> = {
  title: "UI/Text",
  component: Text,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component:
          "Text 컴포넌트는 프로젝트의 모든 텍스트 스타일링을 담당하는 범용 컴포넌트입니다. variant, size, bold 속성을 통해 다양한 스타일을 적용할 수 있습니다.",
      },
    },
    controls: {
      exclude: ["asChild", "ref"],
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "label", "secondary"],
      description: "텍스트 변형을 지정합니다.",
      defaultValue: "default",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "default" },
      },
    },
    size: {
      control: "select",
      options: ["xs", "sm", "base", "lg", "xl", "2xl"],
      description: "텍스트 크기를 지정합니다.",
      defaultValue: "base",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "base" },
      },
    },
    bold: {
      control: "boolean",
      description: "굵은 텍스트 여부를 지정합니다.",
      defaultValue: false,
      table: {
        type: { summary: "boolean" },
      },
    },
    as: {
      control: "select",
      options: ["span", "p", "h1", "h2", "h3", "h4", "h5", "h6", "label"],
      description: "HTML 태그를 지정합니다.",
      defaultValue: "span",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "span" },
      },
    },
    className: {
      control: "text",
      description: "추가적인 CSS 클래스를 지정합니다.",
      table: {
        type: { summary: "string" },
      },
    },
    isLoading: {
      control: "boolean",
      description: "로딩 상태를 표시합니다.",
      defaultValue: false,
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    skeletonProps: {
      control: "object",
      description: "스켈레톤 컴포넌트에 전달할 props를 지정합니다.",
      table: {
        type: { summary: "object" },
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 예제
export const Default: Story = {
  args: {
    children: "기본 텍스트입니다.",
    variant: "default",
    size: "base",
    bold: false,
  },
};

// 라벨 변형
export const AsText: Story = {
  args: {
    children: "라벨 스타일 텍스트입니다.",
    variant: "label",
    size: "base",
    as: "h1",
    htmlFor: "input-example",
  },
};

// 보조 텍스트
export const Secondary: Story = {
  args: {
    children: "보조 텍스트입니다.",
    variant: "secondary",
    size: "sm",
  },
};

// 텍스트 크기 예시
const SizesTemplate = () => {
  return (
    <div className="flex flex-col gap-4">
      <Text size="xs">Extra Small 텍스트</Text>
      <Text size="sm">Small 텍스트</Text>
      <Text size="base">Base 텍스트</Text>
      <Text size="lg">Large 텍스트</Text>
      <Text size="xl">Extra Large 텍스트</Text>
      <Text size="2xl">2X Large 텍스트</Text>
    </div>
  );
};

export const Sizes: Story = {
  render: () => <SizesTemplate />,
};

// 굵은 텍스트 예시
export const BoldText: Story = {
  args: {
    children: "굵은 텍스트입니다.",
    bold: true,
  },
};

// 로딩 상태 예시
export const Loading: Story = {
  args: {
    children: "로딩 중인 텍스트입니다.",
    isLoading: true,
  },
};

// 다양한 크기의 로딩 상태
const LoadingSizesTemplate = () => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <Text size="xs" isLoading />
        <Text size="xs">Extra Small 텍스트</Text>
      </div>
      <div className="flex items-center gap-4">
        <Text size="sm" isLoading />
        <Text size="sm">Small 텍스트</Text>
      </div>
      <div className="flex items-center gap-4">
        <Text size="base" isLoading />
        <Text size="base">Base 텍스트</Text>
      </div>
      <div className="flex items-center gap-4">
        <Text size="lg" isLoading />
        <Text size="lg">Large 텍스트</Text>
      </div>
      <div className="flex items-center gap-4">
        <Text size="xl" isLoading />
        <Text size="xl">Extra Large 텍스트</Text>
      </div>
      <div className="flex items-center gap-4">
        <Text size="2xl" isLoading />
        <Text size="2xl">2X Large 텍스트</Text>
      </div>
    </div>
  );
};

export const LoadingSizes: Story = {
  render: () => <LoadingSizesTemplate />,
};

// 커스텀 스켈레톤 스타일
const CustomSkeletonTemplate = () => {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Text as="h4" size="sm" bold>
          기본 로딩
        </Text>
        <Text size="base" isLoading />
      </div>

      <div className="flex flex-col gap-2">
        <Text as="h4" size="sm" bold>
          너비 자동 조정 비활성화
        </Text>
        <Text
          size="base"
          isLoading
          skeletonProps={{ useDefaultWidth: false, className: "w-full" }}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Text as="h4" size="sm" bold>
          커스텀 색상
        </Text>
        <Text
          size="base"
          isLoading
          skeletonProps={{ className: "bg-blue-100" }}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Text as="h4" size="sm" bold>
          커스텀 모서리 둥글기
        </Text>
        <Text
          size="base"
          isLoading
          skeletonProps={{ className: "rounded-full" }}
        />
      </div>
    </div>
  );
};

export const CustomSkeleton: Story = {
  render: () => <CustomSkeletonTemplate />,
};

// 실제 사용 예시
const RealWorldTemplate = () => {
  return (
    <div className="flex flex-col gap-6 max-w-md">
      <div>
        <Text as="h1" size="xl" bold className="mb-2">
          회원가입
        </Text>
        <Text variant="secondary" size="sm" className="block mb-6">
          아래 정보를 입력하여 계정을 생성하세요.
        </Text>
      </div>

      <div className="flex flex-col gap-2">
        <Text as="label" htmlFor="email" variant="label" bold>
          이메일
        </Text>
        <Input placeholder="example@email.com" />
        <Text variant="secondary" size="sm">
          업무용 이메일을 사용하시는 것을 권장합니다.
        </Text>
      </div>
    </div>
  );
};

export const RealWorldExample: Story = {
  render: () => <RealWorldTemplate />,
};

// 로딩 상태의 실제 사용 예시
const LoadingRealWorldTemplate = () => {
  return (
    <div className="flex flex-col gap-6 max-w-md">
      <div>
        <Text as="h1" size="xl" bold className="mb-2" isLoading />
        <Text
          variant="secondary"
          size="sm"
          className="block mb-6"
          isLoading
          skeletonProps={{ className: "w-3/4" }}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Text
          as="label"
          htmlFor="email"
          variant="label"
          bold
          isLoading
          skeletonProps={{ className: "w-1/4" }}
        />
        <Input isLoading />
        <Text
          variant="secondary"
          size="sm"
          isLoading
          skeletonProps={{ className: "w-2/3" }}
        />
      </div>
    </div>
  );
};

export const LoadingRealWorldExample: Story = {
  render: () => <LoadingRealWorldTemplate />,
};
