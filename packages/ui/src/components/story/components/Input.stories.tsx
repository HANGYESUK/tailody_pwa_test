import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { IoSearchOutline } from "react-icons/io5";
import {
  DateInput,
  DateRangeInput,
  Input,
  PasswordInput,
  TextArea,
} from "../../common";
import { addDays } from "date-fns";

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
    status: {
      control: "object",
      description: "Status object (type and message)",
    },
    prefix: {
      control: "boolean",
      description: "Show prefix icon",
    },
    suffix: {
      control: "boolean",
      description: "Show suffix content",
    },
    isLoading: {
      control: "boolean",
      description: "Show loading skeleton state",
    },
    skeletonProps: {
      control: "object",
      description: "Customize skeleton props",
    },
    inputSize: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size of the input",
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
    status: {
      type: "error",
      message: "Please enter a valid email address",
    },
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
      showMonthYearDropdowns={true}
      yearRange={10}
      {...args}
    />
  ),
};

export const DateRangePicker: Story = {
  render: (args) => (
    <DateRangeInput
      placeholder="Select date range"
      onSelectDateRange={(range) => console.log("Selected range:", range)}
      initialDateRange={{
        from: new Date(),
        to: addDays(new Date(), 7),
      }}
      showMonthYearDropdowns={true}
      yearRange={10}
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

// 로딩 상태 추가
export const Loading: Story = {
  args: {
    placeholder: "This input is loading",
    isLoading: true,
  },
};

// 다양한 크기의 로딩 상태
export const LoadingSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input placeholder="Small input" inputSize="sm" isLoading />
      <Input placeholder="Medium input" inputSize="md" isLoading />
      <Input placeholder="Large input" inputSize="lg" isLoading />
    </div>
  ),
};

// 로딩 상태에서의 다양한 스타일
export const LoadingWithCustomStyle: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input placeholder="Default loading" isLoading />
      <Input
        placeholder="Custom color"
        isLoading
        skeletonProps={{
          className: "bg-blue-100",
        }}
      />
      <Input
        placeholder="Different height"
        isLoading
        skeletonProps={{
          className: "h-14",
        }}
      />
    </div>
  ),
};

// 로딩 상태에서의 다양한 입력 컴포넌트
export const DifferentInputsLoading: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input placeholder="Regular input" isLoading />
      <PasswordInput placeholder="Password input" isLoading />
      <DateInput placeholder="Date input" onSelectDate={() => {}} isLoading />
      <DateRangeInput
        placeholder="Date range input"
        onSelectDateRange={() => {}}
        isLoading
      />
      <div>
        <TextArea placeholder="Text area" rows={4} isLoading />
      </div>
    </div>
  ),
};

// 상태 메시지가 있는 로딩 상태
export const LoadingWithStatus: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input
        placeholder="Error state"
        status={{
          type: "error",
          message: "There was an error",
        }}
        isLoading
      />
      <Input
        placeholder="Success state"
        status={{
          type: "success",
          message: "Success message",
        }}
        isLoading
      />
      <Input
        placeholder="Warning state"
        status={{
          type: "warning",
          message: "Warning message",
        }}
        isLoading
      />
    </div>
  ),
};

// 텍스트 영역 컴포넌트
export const TextAreaComponent: Story = {
  render: () => <TextArea placeholder="Enter your comments here..." rows={4} />,
};

// 로딩 상태 텍스트 영역
export const TextAreaLoading: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <div>
        <h4 className="text-sm font-medium mb-1">기본 (3줄)</h4>
        <TextArea placeholder="기본 텍스트 영역" isLoading />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">4줄</h4>
        <TextArea placeholder="4줄 텍스트 영역" rows={4} isLoading />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">6줄</h4>
        <TextArea placeholder="6줄 텍스트 영역" rows={6} isLoading />
      </div>

      <div>
        <h4 className="text-sm font-medium mb-1">커스텀 스타일</h4>
        <TextArea
          placeholder="커스텀 스타일"
          rows={5}
          isLoading
          skeletonProps={{
            className: "bg-blue-100",
          }}
        />
      </div>
    </div>
  ),
};

// 실제 폼 예시
export const FormExample: Story = {
  render: () => (
    <div className="w-96 p-6 border border-gray-200 rounded-lg">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">회원 가입</h3>
        <Input
          placeholder="이메일"
          type="email"
          prefix={<span className="text-sm">@</span>}
        />
        <PasswordInput placeholder="비밀번호" />
        <PasswordInput
          placeholder="비밀번호 확인"
          status={{
            type: "error",
            message: "비밀번호가 일치하지 않습니다",
          }}
        />
        <Input placeholder="이름" />
        <DateInput placeholder="생년월일" onSelectDate={() => {}} />
        <div className="flex gap-2 mt-4">
          <button className="px-4 py-2 bg-gray-200 rounded-lg w-1/2">
            취소
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg w-1/2">
            가입하기
          </button>
        </div>
      </div>
    </div>
  ),
};

// 로딩 상태 폼 예시
export const LoadingFormExample: Story = {
  render: () => (
    <div className="w-96 p-6 border border-gray-200 rounded-lg">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">회원 가입</h3>
        <Input placeholder="이메일" type="email" isLoading />
        <PasswordInput placeholder="비밀번호" isLoading />
        <PasswordInput placeholder="비밀번호 확인" isLoading />
        <Input placeholder="이름" isLoading />
        <DateInput placeholder="생년월일" onSelectDate={() => {}} isLoading />
        <div className="flex gap-2 mt-4">
          <div className="w-1/2 h-10 bg-gray-100 animate-pulse rounded-lg"></div>
          <div className="w-1/2 h-10 bg-blue-200 animate-pulse rounded-lg"></div>
        </div>
      </div>
    </div>
  ),
};
