import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "../../common";

const meta = {
  title: "UI/Badge", // 경로 수정
  component: Badge,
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
      options: ["default", "secondary", "destructive", "outline"],
      description: "The visual style variant of the badge",
    },
    status: {
      control: "select",
      options: ["success", "warning", "error", undefined],
      description: "The status indicator for the badge",
    },
    isLoading: {
      control: "boolean",
      description: "Shows a loading skeleton instead of the badge content",
    },
    skeletonProps: {
      description:
        "Additional properties to pass to the skeleton component when loading",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
    children: {
      control: "text",
      description: "The content of the badge",
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Badge",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Secondary",
  },
};

export const Destructive: Story = {
  args: {
    variant: "destructive",
    children: "Destructive",
  },
};

export const Outline: Story = {
  args: {
    variant: "outline",
    children: "Outline",
  },
};

export const WithIcon: Story = {
  args: {
    children: (
      <>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mr-1"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m8 12 3 3 5-5" />
        </svg>
        Verified
      </>
    ),
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

export const StatusIndicators: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default" status="success">
        Active
      </Badge>
      <Badge variant="default" status="warning">
        Pending
      </Badge>
      <Badge variant="default" status="error">
        Inactive
      </Badge>
      <Badge variant="outline">Draft</Badge>
    </div>
  ),
};

// 로딩 상태를 보여주는 새로운 스토리들 추가
export const Loading: Story = {
  args: {
    children: "Loading Badge",
    isLoading: true,
  },
};

export const LoadingVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge isLoading>Default</Badge>
      <Badge variant="secondary" isLoading>
        Secondary
      </Badge>
      <Badge variant="destructive" isLoading>
        Destructive
      </Badge>
      <Badge variant="outline" isLoading>
        Outline
      </Badge>
    </div>
  ),
};

export const LoadingWithStatus: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge status="success" isLoading>
        Active
      </Badge>
      <Badge status="warning" isLoading>
        Pending
      </Badge>
      <Badge status="error" isLoading>
        Inactive
      </Badge>
    </div>
  ),
};

export const CustomSkeletonAppearance: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Badge isLoading skeletonProps={{ className: "bg-blue-200" }}>
          Custom Color
        </Badge>
        <Badge isLoading skeletonProps={{ className: "bg-green-200" }}>
          Another Color
        </Badge>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge
          isLoading
          variant="secondary"
          skeletonProps={{ className: "animate-pulse" }}
        >
          Custom Animation
        </Badge>
      </div>
    </div>
  ),
};

export const LoadingStateComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm font-medium mr-2">Normal:</span>
        <Badge>Default</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge status="success">Success</Badge>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm font-medium mr-2">Loading:</span>
        <Badge isLoading>Default</Badge>
        <Badge variant="secondary" isLoading>
          Secondary
        </Badge>
        <Badge status="success" isLoading>
          Success
        </Badge>
      </div>
    </div>
  ),
};

export const LoadingWithIcon: Story = {
  args: {
    isLoading: true,
    children: (
      <>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="12"
          height="12"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="mr-1"
        >
          <circle cx="12" cy="12" r="10" />
          <path d="m8 12 3 3 5-5" />
        </svg>
        Verified
      </>
    ),
  },
};

export const FilterExample: Story = {
  render: () => {
    const options = [
      { label: "All", value: "all" },
      { label: "In Progress", value: "in-progress" },
      { label: "Completed", value: "completed" },
      { label: "Pending", value: "pending" },
    ];

    const selectedValue = "all";

    return (
      <div className="p-4 border rounded-md max-w-md">
        <h3 className="mb-2 font-medium">Status Filter</h3>
        <div className="flex flex-wrap gap-2">
          {options.map((option) => (
            <Badge
              key={option.value}
              variant={selectedValue === option.value ? "default" : "outline"}
              className="cursor-pointer"
            >
              {option.label}
            </Badge>
          ))}
        </div>
        <div className="mt-4">
          <h3 className="mb-2 font-medium">Loading State</h3>
          <div className="flex flex-wrap gap-2">
            {options.map((option) => (
              <Badge
                key={option.value}
                isLoading
                variant={selectedValue === option.value ? "default" : "outline"}
                className="cursor-pointer"
              >
                {option.label}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    );
  },
};
