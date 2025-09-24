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
      options: ["default", "secondary", "destructive", "outline", "light"],
      description: "The visual style variant of the badge",
    },
    shape: {
      control: "select",
      options: ["rounded", "square"],
      description: "The shape of the badge",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg", "xl"],
      description: "The size of the badge",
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

export const Light: Story = {
  args: {
    variant: "light",
    children: "Light",
  },
};

// Shape Variants
export const SquareShape: Story = {
  args: {
    shape: "square",
    children: "Square Badge",
  },
};

export const RoundedShape: Story = {
  args: {
    shape: "rounded",
    children: "Rounded Badge",
  },
};

export const ShapeComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm font-medium mr-2">Rounded:</span>
        <Badge shape="rounded">Default</Badge>
        <Badge variant="secondary" shape="rounded">
          Secondary
        </Badge>
        <Badge variant="destructive" shape="rounded">
          Destructive
        </Badge>
        <Badge variant="outline" shape="rounded">
          Outline
        </Badge>
        <Badge variant="light" shape="rounded">
          Light
        </Badge>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm font-medium mr-2">Square:</span>
        <Badge shape="square">Default</Badge>
        <Badge variant="secondary" shape="square">
          Secondary
        </Badge>
        <Badge variant="destructive" shape="square">
          Destructive
        </Badge>
        <Badge variant="outline" shape="square">
          Outline
        </Badge>
        <Badge variant="light" shape="square">
          Light
        </Badge>
      </div>
    </div>
  ),
};

export const AllShapeSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm font-medium mr-2">Rounded Sizes:</span>
        <Badge shape="rounded" size="sm">
          Small
        </Badge>
        <Badge shape="rounded" size="md">
          Medium
        </Badge>
        <Badge shape="rounded" size="lg">
          Large
        </Badge>
        <Badge shape="rounded" size="xl">
          Extra Large
        </Badge>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm font-medium mr-2">Square Sizes:</span>
        <Badge shape="square" size="sm">
          Small
        </Badge>
        <Badge shape="square" size="md">
          Medium
        </Badge>
        <Badge shape="square" size="lg">
          Large
        </Badge>
        <Badge shape="square" size="xl">
          Extra Large
        </Badge>
      </div>
    </div>
  ),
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

export const SquareWithIcon: Story = {
  args: {
    shape: "square",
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

export const LightWithIcon: Story = {
  args: {
    variant: "light",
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
      <Badge variant="light">Light</Badge>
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
      <Badge variant="light">Light</Badge>
    </div>
  ),
};

export const SquareStatusIndicators: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="default" status="success" shape="square">
        Active
      </Badge>
      <Badge variant="default" status="warning" shape="square">
        Pending
      </Badge>
      <Badge variant="default" status="error" shape="square">
        Inactive
      </Badge>
      <Badge variant="outline" shape="square">
        Draft
      </Badge>
      <Badge variant="light" shape="square">
        Light
      </Badge>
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

export const LoadingSquare: Story = {
  args: {
    children: "Loading Square Badge",
    isLoading: true,
    shape: "square",
  },
};

export const LoadingLight: Story = {
  args: {
    children: "Loading Light Badge",
    isLoading: true,
    variant: "light",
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
      <Badge variant="light" isLoading>
        Light
      </Badge>
    </div>
  ),
};

export const LoadingSquareVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge isLoading shape="square">
        Default
      </Badge>
      <Badge variant="secondary" isLoading shape="square">
        Secondary
      </Badge>
      <Badge variant="destructive" isLoading shape="square">
        Destructive
      </Badge>
      <Badge variant="outline" isLoading shape="square">
        Outline
      </Badge>
      <Badge variant="light" isLoading shape="square">
        Light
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

export const LoadingShapeComparison: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm font-medium mr-2">Rounded Loading:</span>
        <Badge isLoading shape="rounded">
          Default
        </Badge>
        <Badge variant="secondary" isLoading shape="rounded">
          Secondary
        </Badge>
        <Badge status="success" isLoading shape="rounded">
          Success
        </Badge>
        <Badge variant="light" isLoading shape="rounded">
          Light
        </Badge>
      </div>
      <div className="flex flex-wrap gap-2 items-center">
        <span className="text-sm font-medium mr-2">Square Loading:</span>
        <Badge isLoading shape="square">
          Default
        </Badge>
        <Badge variant="secondary" isLoading shape="square">
          Secondary
        </Badge>
        <Badge status="success" isLoading shape="square">
          Success
        </Badge>
        <Badge variant="light" isLoading shape="square">
          Light
        </Badge>
      </div>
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
        <Badge
          isLoading
          shape="square"
          skeletonProps={{ className: "bg-green-200" }}
        >
          Square Custom Color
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
        <Badge
          isLoading
          variant="light"
          shape="square"
          skeletonProps={{ className: "animate-pulse" }}
        >
          Light Square Animation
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
        <Badge variant="light">Light</Badge>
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
        <Badge variant="light" isLoading>
          Light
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
        <h3 className="mb-2 font-medium">Status Filter - Rounded</h3>
        <div className="flex flex-wrap gap-2">
          {options.map((option) => (
            <Badge
              key={option.value}
              variant={selectedValue === option.value ? "default" : "outline"}
              shape="rounded"
              className="cursor-pointer"
            >
              {option.label}
            </Badge>
          ))}
        </div>

        <h3 className="mb-2 mt-4 font-medium">Status Filter - Square</h3>
        <div className="flex flex-wrap gap-2">
          {options.map((option) => (
            <Badge
              key={option.value}
              variant={selectedValue === option.value ? "default" : "outline"}
              shape="square"
              className="cursor-pointer"
            >
              {option.label}
            </Badge>
          ))}
        </div>

        <h3 className="mb-2 mt-4 font-medium">Status Filter - Light</h3>
        <div className="flex flex-wrap gap-2">
          {options.map((option) => (
            <Badge
              key={option.value}
              variant={selectedValue === option.value ? "light" : "outline"}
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

// Playground Story for testing all combinations
export const Playground: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-6 p-4">
      <div>
        <h3 className="text-lg font-semibold mb-3">Rounded Badges</h3>
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Badge shape="rounded" size="sm">
              Small
            </Badge>
            <Badge shape="rounded" size="md">
              Medium
            </Badge>
            <Badge shape="rounded" size="lg">
              Large
            </Badge>
            <Badge shape="rounded" size="xl">
              XL
            </Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge shape="rounded" variant="secondary">
              Secondary
            </Badge>
            <Badge shape="rounded" variant="destructive">
              Destructive
            </Badge>
            <Badge shape="rounded" variant="outline">
              Outline
            </Badge>
            <Badge shape="rounded" variant="light">
              Light
            </Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge shape="rounded" status="success">
              Success
            </Badge>
            <Badge shape="rounded" status="warning">
              Warning
            </Badge>
            <Badge shape="rounded" status="error">
              Error
            </Badge>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Square Badges</h3>
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            <Badge shape="square" size="sm">
              Small
            </Badge>
            <Badge shape="square" size="md">
              Medium
            </Badge>
            <Badge shape="square" size="lg">
              Large
            </Badge>
            <Badge shape="square" size="xl">
              XL
            </Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge shape="square" variant="secondary">
              Secondary
            </Badge>
            <Badge shape="square" variant="destructive">
              Destructive
            </Badge>
            <Badge shape="square" variant="outline">
              Outline
            </Badge>
            <Badge shape="square" variant="light">
              Light
            </Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge shape="square" status="success">
              Success
            </Badge>
            <Badge shape="square" status="warning">
              Warning
            </Badge>
            <Badge shape="square" status="error">
              Error
            </Badge>
          </div>
        </div>
      </div>
    </div>
  ),
};
