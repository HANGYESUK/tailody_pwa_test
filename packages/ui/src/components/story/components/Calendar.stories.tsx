import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Calendar } from "../../common";
import { addDays } from "date-fns";

const meta = {
  title: "UI/Calendar",
  component: Calendar,
  parameters: {
    layout: "centered",
    controls: {
      exclude: ["asChild", "ref"],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    mode: {
      control: "select",
      options: ["single", "multiple", "range", "default"],
      description: "Selection mode of the calendar",
    },
    selected: {
      control: "date",
      description: "Selected date(s)",
    },
    disabled: {
      control: "boolean",
      description: "Disabled state",
    },
    showOutsideDays: {
      control: "boolean",
      description: "Show days from previous/next months",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
    onSelect: { action: "date selected" },
  },
} satisfies Meta<typeof Calendar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    mode: "single",
  },
};

export const WithSelectedDate: Story = {
  args: {
    mode: "single",
    selected: new Date(),
  },
};

export const RangeSelection: Story = {
  args: {
    mode: "range",
    selected: {
      from: new Date(),
      to: addDays(new Date(), 7),
    },
  },
};

export const MultipleSelection: Story = {
  args: {
    mode: "multiple",
    selected: [new Date(), addDays(new Date(), 3), addDays(new Date(), 7)],
  },
};

export const DisabledState: Story = {
  args: {
    mode: "single",
    disabled: true,
  },
};

export const HideOutsideDays: Story = {
  args: {
    mode: "single",
    showOutsideDays: false,
  },
};

export const CustomStyling: Story = {
  args: {
    mode: "single",
    className: "rounded-lg border shadow-lg",
  },
};

export const WithDisabledDates: Story = {
  args: {
    mode: "single",
    disabled: [
      { from: addDays(new Date(), -5), to: addDays(new Date(), -2) },
      { from: addDays(new Date(), 2), to: addDays(new Date(), 5) },
    ],
  },
};

export const WithFooter: Story = {
  args: {
    mode: "single",
    footer: "Choose a date",
  },
};

export const WithCustomClassNames: Story = {
  args: {
    mode: "single",
    classNames: {
      day_selected: "bg-blue-500 text-white hover:bg-blue-600",
      day_today: "border border-blue-500",
    },
  },
};
