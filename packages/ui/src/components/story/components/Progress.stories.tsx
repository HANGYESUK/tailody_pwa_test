import React, { useEffect, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Progress } from "../../common";

const meta = {
  title: "UI/Progress",
  component: Progress,
  parameters: {
    layout: "centered",
    controls: {
      exclude: ["asChild", "ref"],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    value: {
      control: {
        type: "range",
        min: 0,
        max: 100,
        step: 1,
      },
      description: "The progress value (0-100)",
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
  },
} satisfies Meta<typeof Progress>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 50,
  },
};

export const Empty: Story = {
  args: {
    value: 0,
  },
};

export const Quarter: Story = {
  args: {
    value: 25,
  },
};

export const Half: Story = {
  args: {
    value: 50,
  },
};

export const ThreeQuarters: Story = {
  args: {
    value: 75,
  },
};

export const Complete: Story = {
  args: {
    value: 100,
  },
};

export const ProgressSteps: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>0%</span>
          <span>Empty</span>
        </div>
        <Progress value={0} />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>25%</span>
          <span>Quarter</span>
        </div>
        <Progress value={25} />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>50%</span>
          <span>Half</span>
        </div>
        <Progress value={50} />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>75%</span>
          <span>Three Quarters</span>
        </div>
        <Progress value={75} />
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span>100%</span>
          <span>Complete</span>
        </div>
        <Progress value={100} />
      </div>
    </div>
  ),
};

export const DifferentSizes: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <div className="text-sm font-medium">Extra Small (h-1)</div>
        <Progress value={60} className="h-1" />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Small (h-2) - Default</div>
        <Progress value={60} />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Medium (h-3)</div>
        <Progress value={60} className="h-3" />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Large (h-4)</div>
        <Progress value={60} className="h-4" />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Extra Large (h-6)</div>
        <Progress value={60} className="h-6" />
      </div>
    </div>
  ),
};

export const ColorVariants: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <div className="text-sm font-medium">Default (Primary)</div>
        <Progress value={60} />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Success (Green)</div>
        <Progress
          value={60}
          className="[&>[data-slot=progress-indicator]]:bg-green-500"
        />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Warning (Yellow)</div>
        <Progress
          value={60}
          className="[&>[data-slot=progress-indicator]]:bg-yellow-500"
        />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Danger (Red)</div>
        <Progress
          value={60}
          className="[&>[data-slot=progress-indicator]]:bg-red-500"
        />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Info (Blue)</div>
        <Progress
          value={60}
          className="[&>[data-slot=progress-indicator]]:bg-blue-500"
        />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Purple</div>
        <Progress
          value={60}
          className="[&>[data-slot=progress-indicator]]:bg-purple-500"
        />
      </div>
    </div>
  ),
};

export const CustomBackground: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <div className="text-sm font-medium">Light Background</div>
        <Progress value={60} className="bg-gray-100" />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Dark Background</div>
        <Progress
          value={60}
          className="bg-gray-800 [&>[data-slot=progress-indicator]]:bg-white"
        />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Colored Background</div>
        <Progress
          value={60}
          className="bg-blue-100 [&>[data-slot=progress-indicator]]:bg-blue-600"
        />
      </div>
    </div>
  ),
};

export const AnimatedProgress: Story = {
  render: () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            return 0;
          }
          return prev + 1;
        });
      }, 100);

      return () => clearInterval(timer);
    }, []);

    return (
      <div className="w-80 space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Animated Progress</span>
            <span>{progress}%</span>
          </div>
          <Progress value={progress} />
        </div>
      </div>
    );
  },
};

export const FileUploadExample: Story = {
  render: () => {
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);

    const startUpload = () => {
      setIsUploading(true);
      setUploadProgress(0);

      const timer = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            setIsUploading(false);
            return 100;
          }
          return prev + Math.random() * 10;
        });
      }, 200);
    };

    const resetUpload = () => {
      setUploadProgress(0);
      setIsUploading(false);
    };

    return (
      <div className="w-80 space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>File Upload</span>
            <span>{Math.round(uploadProgress)}%</span>
          </div>
          <Progress
            value={uploadProgress}
            className="[&>[data-slot=progress-indicator]]:bg-green-500"
          />
          <div className="text-xs text-gray-500">
            {isUploading
              ? "Uploading..."
              : uploadProgress === 100
                ? "Upload Complete!"
                : "Ready to upload"}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={startUpload}
            disabled={isUploading}
            className="px-3 py-1 bg-blue-500 text-white rounded text-sm disabled:opacity-50"
          >
            {isUploading ? "Uploading..." : "Start Upload"}
          </button>
          <button
            onClick={resetUpload}
            className="px-3 py-1 bg-gray-500 text-white rounded text-sm"
          >
            Reset
          </button>
        </div>
      </div>
    );
  },
};

export const LoadingStates: Story = {
  render: () => {
    const [loading1, setLoading1] = useState(0);
    const [loading2, setLoading2] = useState(0);
    const [loading3, setLoading3] = useState(0);

    useEffect(() => {
      const timer1 = setInterval(() => {
        setLoading1((prev) => (prev + 2) % 101);
      }, 100);

      const timer2 = setInterval(() => {
        setLoading2((prev) => (prev + 1.5) % 101);
      }, 150);

      const timer3 = setInterval(() => {
        setLoading3((prev) => (prev + 1) % 101);
      }, 200);

      return () => {
        clearInterval(timer1);
        clearInterval(timer2);
        clearInterval(timer3);
      };
    }, []);

    return (
      <div className="w-80 space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Fast Loading</span>
            <span>{Math.round(loading1)}%</span>
          </div>
          <Progress
            value={loading1}
            className="[&>[data-slot=progress-indicator]]:bg-blue-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Medium Loading</span>
            <span>{Math.round(loading2)}%</span>
          </div>
          <Progress
            value={loading2}
            className="[&>[data-slot=progress-indicator]]:bg-green-500"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Slow Loading</span>
            <span>{Math.round(loading3)}%</span>
          </div>
          <Progress
            value={loading3}
            className="[&>[data-slot=progress-indicator]]:bg-purple-500"
          />
        </div>
      </div>
    );
  },
};

export const WithLabels: Story = {
  render: () => (
    <div className="w-80 space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">Task 1: Data Processing</span>
          <span className="text-xs text-gray-500">25/100</span>
        </div>
        <Progress value={25} />
        <div className="text-xs text-gray-500">Processing user data...</div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">
            Task 2: Image Optimization
          </span>
          <span className="text-xs text-gray-500">60/100</span>
        </div>
        <Progress
          value={60}
          className="[&>[data-slot=progress-indicator]]:bg-orange-500"
        />
        <div className="text-xs text-gray-500">
          Optimizing images for web...
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">
            Task 3: Database Migration
          </span>
          <span className="text-xs text-gray-500">95/100</span>
        </div>
        <Progress
          value={95}
          className="[&>[data-slot=progress-indicator]]:bg-green-500"
        />
        <div className="text-xs text-gray-500">Almost complete...</div>
      </div>
    </div>
  ),
};

export const SquareProgress: Story = {
  render: () => (
    <div className="w-80 space-y-4">
      <div className="space-y-2">
        <div className="text-sm font-medium">
          Square Progress (rounded-none)
        </div>
        <Progress
          value={60}
          className="rounded-none [&>[data-slot=progress-indicator]]:rounded-none"
        />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Slightly Rounded (rounded-sm)</div>
        <Progress
          value={60}
          className="rounded-sm [&>[data-slot=progress-indicator]]:rounded-sm"
        />
      </div>

      <div className="space-y-2">
        <div className="text-sm font-medium">Medium Rounded (rounded-md)</div>
        <Progress
          value={60}
          className="rounded-md [&>[data-slot=progress-indicator]]:rounded-md"
        />
      </div>
    </div>
  ),
};

export const Playground: Story = {
  render: () => (
    <div className="w-80 space-y-8">
      {/* Sizes Demo */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Size Variants</h3>
        <div className="space-y-3">
          <Progress value={40} className="h-1" />
          <Progress value={50} className="h-2" />
          <Progress value={60} className="h-3" />
          <Progress value={70} className="h-4" />
        </div>
      </section>

      {/* Colors Demo */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Color Variants</h3>
        <div className="space-y-3">
          <Progress value={60} />
          <Progress
            value={60}
            className="[&>[data-slot=progress-indicator]]:bg-green-500"
          />
          <Progress
            value={60}
            className="[&>[data-slot=progress-indicator]]:bg-red-500"
          />
          <Progress
            value={60}
            className="[&>[data-slot=progress-indicator]]:bg-purple-500"
          />
        </div>
      </section>

      {/* Shapes Demo */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Shape Variants</h3>
        <div className="space-y-3">
          <Progress value={60} className="rounded-full" />
          <Progress
            value={60}
            className="rounded-md [&>[data-slot=progress-indicator]]:rounded-md"
          />
          <Progress
            value={60}
            className="rounded-none [&>[data-slot=progress-indicator]]:rounded-none"
          />
        </div>
      </section>
    </div>
  ),
};
