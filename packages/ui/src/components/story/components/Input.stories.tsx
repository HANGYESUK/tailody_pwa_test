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

// 새로 추가된 시간 선택 기능이 포함된 DatePicker 스토리들
export const DatePickerWithTime: Story = {
  render: (args) => (
    <DateInput
      placeholder="Select date and time"
      onSelectDate={(date) => console.log("Selected date with time:", date)}
      enableTimeSelection={true}
      showMonthYearDropdowns={true}
      yearRange={10}
      {...args}
    />
  ),
};

export const DatePickerWith24HourTime: Story = {
  render: (args) => (
    <DateInput
      placeholder="Select date and time (24h)"
      onSelectDate={(date) => console.log("Selected date with 24h time:", date)}
      enableTimeSelection={true}
      is24Hour={true}
      showMonthYearDropdowns={true}
      yearRange={10}
      {...args}
    />
  ),
};

export const DatePickerWithSeconds: Story = {
  render: (args) => (
    <DateInput
      placeholder="Select date, time and seconds"
      onSelectDate={(date) => console.log("Selected date with seconds:", date)}
      enableTimeSelection={true}
      showSeconds={true}
      showMonthYearDropdowns={true}
      yearRange={10}
      {...args}
    />
  ),
};

export const DatePickerWith24HourAndSeconds: Story = {
  render: (args) => (
    <DateInput
      placeholder="Select date, time (24h) and seconds"
      onSelectDate={(date) =>
        console.log("Selected date with 24h time and seconds:", date)
      }
      enableTimeSelection={true}
      is24Hour={true}
      showSeconds={true}
      showMonthYearDropdowns={true}
      yearRange={10}
      {...args}
    />
  ),
};

export const DatePickerWithCustomFormat: Story = {
  render: (args) => (
    <DateInput
      placeholder="Custom format (yyyy/MM/dd HH:mm)"
      onSelectDate={(date) =>
        console.log("Selected date with custom format:", date)
      }
      enableTimeSelection={true}
      is24Hour={true}
      dateTimeFormat="yyyy/MM/dd HH:mm"
      showMonthYearDropdowns={true}
      yearRange={10}
      {...args}
    />
  ),
};

export const DatePickerWithInitialDateTime: Story = {
  render: (args) => {
    const initialDate = new Date();
    initialDate.setHours(14, 30, 45); // 2:30:45 PM

    return (
      <DateInput
        placeholder="With initial date and time"
        onSelectDate={(date) => console.log("Selected date:", date)}
        enableTimeSelection={true}
        showSeconds={true}
        initialValue={initialDate}
        showMonthYearDropdowns={true}
        yearRange={10}
        {...args}
      />
    );
  },
};

export const DatePickerGhostVariant: Story = {
  render: (args) => (
    <DateInput
      placeholder="Ghost variant with time"
      variants="ghost"
      onSelectDate={(date) => console.log("Selected date (ghost):", date)}
      enableTimeSelection={true}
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
      <DateInput
        placeholder="Date input with time"
        onSelectDate={() => {}}
        enableTimeSelection={true}
        isLoading
      />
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

// 시간 선택 기능을 보여주는 종합 예시
export const TimeSelectionShowcase: Story = {
  render: () => (
    <div className="flex flex-col gap-6 w-96">
      <div>
        <h4 className="text-lg font-medium mb-3">시간 선택 기능 모음</h4>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              기본 12시간 형식
            </label>
            <DateInput
              placeholder="날짜와 시간 선택"
              onSelectDate={(date) => console.log("12h format:", date)}
              enableTimeSelection={true}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              24시간 형식
            </label>
            <DateInput
              placeholder="24시간 형식"
              onSelectDate={(date) => console.log("24h format:", date)}
              enableTimeSelection={true}
              is24Hour={true}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              초 단위 포함
            </label>
            <DateInput
              placeholder="초 단위까지 선택"
              onSelectDate={(date) => console.log("With seconds:", date)}
              enableTimeSelection={true}
              showSeconds={true}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              24시간 + 초 단위
            </label>
            <DateInput
              placeholder="24시간 + 초 단위"
              onSelectDate={(date) => console.log("24h with seconds:", date)}
              enableTimeSelection={true}
              is24Hour={true}
              showSeconds={true}
            />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">
              커스텀 형식 (yyyy.MM.dd a hh:mm)
            </label>
            <DateInput
              placeholder="커스텀 형식"
              onSelectDate={(date) => console.log("Custom format:", date)}
              enableTimeSelection={true}
              dateTimeFormat="yyyy.MM.dd a hh:mm"
            />
          </div>
        </div>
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

// 시간 선택이 포함된 실제 폼 예시
export const FormExampleWithTime: Story = {
  render: () => (
    <div className="w-96 p-6 border border-gray-200 rounded-lg">
      <div className="space-y-4">
        <h3 className="text-lg font-medium">이벤트 등록</h3>
        <Input placeholder="이벤트 제목" />
        <DateInput
          placeholder="시작 날짜 및 시간"
          onSelectDate={(date) => console.log("Start:", date)}
          enableTimeSelection={true}
        />
        <DateInput
          placeholder="종료 날짜 및 시간"
          onSelectDate={(date) => console.log("End:", date)}
          enableTimeSelection={true}
        />
        <TextArea placeholder="이벤트 설명" rows={3} />
        <div className="flex gap-2 mt-4">
          <button className="px-4 py-2 bg-gray-200 rounded-lg w-1/2">
            취소
          </button>
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg w-1/2">
            등록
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

// 날짜 제한이 있는 DateInput 예시
export const DateInputWithLimits: Story = {
  render: () => {
    const today = new Date();
    const minDate = new Date();
    minDate.setDate(today.getDate() - 30); // 30일 전부터
    const maxDate = new Date();
    maxDate.setDate(today.getDate() + 30); // 30일 후까지

    return (
      <div className="flex flex-col gap-4 w-80">
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">
            날짜 제한 (±30일)
          </label>
          <DateInput
            placeholder="제한된 날짜 범위"
            onSelectDate={(date) => console.log("Limited date:", date)}
            minDate={minDate}
            maxDate={maxDate}
          />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700 mb-1 block">
            시간 선택 + 날짜 제한
          </label>
          <DateInput
            placeholder="제한된 날짜 + 시간"
            onSelectDate={(date) => console.log("Limited datetime:", date)}
            enableTimeSelection={true}
            minDate={minDate}
            maxDate={maxDate}
          />
        </div>
      </div>
    );
  },
};
