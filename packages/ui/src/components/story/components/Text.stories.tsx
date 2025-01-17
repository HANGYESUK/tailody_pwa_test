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
      options: ["span", "p", "h1", "h2", "h3", "h4", "h5", "h6", "Text"],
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
        <Text as="h1" htmlFor="email" variant="label" bold>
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
