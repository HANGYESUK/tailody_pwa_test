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
      options: ["sm", "md"],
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
