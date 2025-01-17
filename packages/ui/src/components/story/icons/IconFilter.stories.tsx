import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Filter } from "../../icons";

const meta: Meta<typeof Filter> = {
  title: "Icons/Filter",
  component: Filter,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    width: {
      control: { type: "number" },
      description: "아이콘의 너비",
    },
    height: {
      control: { type: "number" },
      description: "아이콘의 높이",
    },
    color: {
      control: { type: "color" },
      description: "아이콘의 색상",
    },
    className: {
      control: "text",
      description: "추가적인 CSS 클래스",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Filter>;

export const Default: Story = {
  args: {
    width: 24,
    height: 24,
  },
};

export const CustomSize: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <Filter width={16} height={16} />
      <Filter width={24} height={24} />
      <Filter width={32} height={32} />
      <Filter width={48} height={48} />
    </div>
  ),
};

export const CustomColors: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <Filter width={24} height={24} className="text-blue-500" />
      <Filter width={24} height={24} className="text-red-500" />
      <Filter width={24} height={24} className="text-green-500" />
      <Filter width={24} height={24} className="text-yellow-500" />
      <Filter width={24} height={24} className="text-purple-500" />
    </div>
  ),
};

export const WithBackground: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <div className="p-2 bg-blue-100 rounded">
        <Filter width={24} height={24} className="text-blue-500" />
      </div>
      <div className="p-2 bg-red-100 rounded">
        <Filter width={24} height={24} className="text-red-500" />
      </div>
      <div className="p-2 bg-green-100 rounded">
        <Filter width={24} height={24} className="text-green-500" />
      </div>
    </div>
  ),
};

export const InContext: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <button className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
        <Filter width={20} height={20} />
        <span>필터</span>
      </button>

      <div className="flex items-center gap-2 text-blue-500">
        <Filter width={20} height={20} />
        <span>필터 적용됨</span>
      </div>

      <div className="bg-gray-100 p-2 rounded-full">
        <Filter width={20} height={20} className="text-gray-600" />
      </div>
    </div>
  ),
};

export const Animated: Story = {
  render: () => (
    <div className="flex gap-8 items-center">
      <Filter
        width={24}
        height={24}
        className="hover:scale-125 transition-transform"
      />
      <Filter
        width={24}
        height={24}
        className="hover:rotate-180 transition-transform"
      />
      <Filter width={24} height={24} className="animate-pulse text-blue-500" />
    </div>
  ),
};

export const Responsive: Story = {
  render: () => (
    <Filter className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12" />
  ),
};

export const DarkMode: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4">
      <div className="p-4 bg-white rounded-lg">
        <Filter width={24} height={24} className="text-gray-800" />
      </div>
      <div className="p-4 bg-gray-800 rounded-lg">
        <Filter width={24} height={24} className="text-white" />
      </div>
    </div>
  ),
};
