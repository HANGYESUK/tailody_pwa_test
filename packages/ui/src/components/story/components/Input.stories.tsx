import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { IoSearchOutline } from "react-icons/io5";
import { DateInput, Input, PasswordInput } from "../../common";

const meta: Meta<typeof Input> = {
  title: "UI/Input",
  component: Input,
  parameters: {
    layout: "centered",
    exclude: ["asChild", "ref"],
  },
  tags: ["autodocs"],
  argTypes: {
    placeholder: {
      control: "text",
      description: "Input placeholder text",
    },
    type: {
      control: "select",
      options: ["text", "email", "tel", "number", "date"],
      description: "Input type",
    },
    disabled: {
      control: "boolean",
      description: "Disabled state",
    },
    error: {
      control: "text",
      description: "Error message",
    },
    prefix: {
      control: "boolean",
      description: "Show prefix icon",
    },
    suffix: {
      control: "boolean",
      description: "Show suffix content",
    },
    onChange: { action: "changed" },
    onFocus: { action: "focused" },
    onBlur: { action: "blurred" },
  },
};

export default meta;

type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: "Enter text",
  },
};

export const WithPrefix: Story = {
  args: {
    placeholder: "Search...",
    prefix: <IoSearchOutline />,
  },
};

export const WithSuffix: Story = {
  args: {
    placeholder: "Enter weight",
    suffix: "kg",
  },
};

export const WithError: Story = {
  args: {
    placeholder: "Enter email",
    type: "email",
    error: "Please enter a valid email address",
  },
};

export const Disabled: Story = {
  args: {
    placeholder: "This input is disabled",
    disabled: true,
  },
};

export const Password: Story = {
  render: (args) => (
    <PasswordInput placeholder="Enter your password" {...args} />
  ),
};

export const DatePicker: Story = {
  render: (args) => (
    <DateInput
      placeholder="Select date"
      onSelectDate={(date) => console.log("Selected date:", date)}
      {...args}
    />
  ),
};

export const Required: Story = {
  args: {
    placeholder: "This field is required",
    required: true,
  },
};

export const WithValue: Story = {
  args: {
    value: "Input with value",
    onChange: undefined,
  },
};

export const ReadOnly: Story = {
  args: {
    value: "This is read only",
    readOnly: true,
  },
};
