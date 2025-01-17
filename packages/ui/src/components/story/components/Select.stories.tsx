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
