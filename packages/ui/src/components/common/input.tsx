"use client";

import React, { useState } from "react";
import { IoCalendarOutline } from "react-icons/io5";
import { useToggle } from "react-use";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { cn } from "../../lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Calendar } from "./calendar";

// 상태 타입 정의
type StatusType = "error" | "success" | "warning";

interface StatusProps {
  type: StatusType;
  message?: React.ReactNode;
}

type Size = "sm" | "md" | "lg";

const sizeStyles: Record<Size, string> = {
  sm: "h-8",
  md: "h-12",
  lg: "h-16",
};

/**
 * 기본 입력 필드 스타일 설정
 */
const baseInputStyles = {
  wrapper:
    "peer h-12 w-full px-3 py-2 rounded-xl text-neutral-400 transition-colors outline-none",
  text: "text-sm font-medium placeholder:text-neutral-200",
  border: "bg-white border border-neutral-100",
  focus:
    "focus:outline-none focus:ring-0 focus:border-2 focus:border-brand-400",
  states: "disabled:bg-neutral-50 disabled:text-neutral-200",
  caret: "caret-brand-400",
} as const;

// 상태별 스타일 정의
const statusStyles: Record<StatusType, string> = {
  error: "border-danger-500 focus:border-danger-500",
  success: "border-success-500 focus:border-success-500",
  warning: "border-warning-500 focus:border-warning-500",
};

// 상태별 메시지 스타일 정의
const statusMessageStyles: Record<StatusType, string> = {
  error: "text-danger-500",
  success: "text-success-500",
  warning: "text-warning-500",
};

// 날짜 입력 필드용 스타일
const { focus, ...dateInputStyles } = baseInputStyles;

// 아이콘 공통 스타일
const iconStyle =
  "absolute top-1/2 -translate-y-1/2 flex items-center text-neutral-400 peer-disabled:text-neutral-200 pointer-events-none shrink-0 text-sm font-medium";

// 메시지 기본 스타일
const messageBaseStyle = "ml-1 mt-1 text-start text-xs font-medium";

// 기본 props 인터페이스
interface BaseProps {
  status?: StatusProps;
  id?: string;
  inputSize?: Size;
}

// Input 컴포넌트 props 인터페이스
interface InputProps
  extends Omit<
      React.InputHTMLAttributes<HTMLInputElement>,
      "prefix" | "suffix"
    >,
    BaseProps {
  prefix?: React.ReactNode;
  suffix?: React.ReactNode | string;
  dateFormatter?: (selectedDate: Date | undefined) => string;
}

// TextArea 컴포넌트 props 인터페이스
interface TextAreaProps
  extends React.InputHTMLAttributes<HTMLTextAreaElement>,
    BaseProps {}

/**
 * 상태 메시지를 표시하는 컴포넌트
 */
const StatusMessage = ({ type, message }: StatusProps) => (
  <p
    className={cn(messageBaseStyle, statusMessageStyles[type], "absolute")}
    style={{ letterSpacing: "-0.36px" }}
  >
    {message}
  </p>
);

/**
 * 기본 입력 필드 컴포넌트
 */
const Input = ({
  prefix,
  suffix,
  className,
  type,
  status,
  id,
  inputSize = "md",
  ...props
}: InputProps) => {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  const classes = cn(
    Object.values(type === "date" ? dateInputStyles : baseInputStyles),
    sizeStyles[inputSize],
    prefix && "pl-10",
    suffix && "pr-10",
    status && statusStyles[status.type],
    className,
  );

  /**
   * 아이콘 렌더링 함수
   */
  const renderIcon = (position: "left" | "right", content: React.ReactNode) => (
    <div className={cn(iconStyle, position === "left" ? "left-3" : "right-3")}>
      <span className="flex h-6 w-6 items-center justify-center">
        {content}
      </span>
    </div>
  );

  return (
    <div className={cn("grow", status?.message && "pb-4")}>
      <div className="relative">
        {prefix && renderIcon("left", prefix)}

        {type === "date" ? (
          <input
            id={inputId}
            className={classes}
            autoComplete={undefined}
            readOnly
            {...props}
          />
        ) : (
          <input
            type={type}
            id={inputId}
            className={classes}
            autoComplete={undefined}
            {...props}
          />
        )}

        {suffix && renderIcon("right", suffix)}
      </div>

      {status?.message && (
        <StatusMessage type={status.type} message={status.message} />
      )}
    </div>
  );
};

// custom PasswordInput
export function PasswordInput(props: InputProps) {
  const [currentType, setCurrentType] = useState("password");
  const Icon = currentType === "password" ? IoMdEyeOff : IoMdEye;

  return (
    <Input
      {...props}
      type={currentType}
      suffix={
        <Icon
          className="pointer-events-auto h-full w-full cursor-pointer"
          onMouseDown={(e) => {
            e.preventDefault();
            setCurrentType(currentType === "password" ? "text" : "password");
            e.currentTarget.closest("div")?.querySelector("input")?.focus();
          }}
        />
      }
    />
  );
}

// custom DateInput
export interface DateInputProps extends InputProps {
  onSelectDate: (date: Date | undefined) => void;
}

const DateInput = ({ onSelectDate, ...props }: DateInputProps) => {
  const [calendarOpen, setCalendarOpen] = useToggle(false);
  const [date, setDate] = useState<Date>();

  return (
    <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
      <PopoverTrigger asChild>
        <Input
          {...props}
          type="date"
          className={cn({
            "focus: border-2 border-brand-400 outline-none ring-0":
              calendarOpen,
          })}
          suffix={<IoCalendarOutline className="h-full w-full" />}
        />
      </PopoverTrigger>

      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          defaultMonth={date}
          onSelect={(selectedDate) => {
            setDate(selectedDate);
            setCalendarOpen(false);
            onSelectDate(selectedDate);
          }}
          modifiersStyles={{
            selected: {
              backgroundColor: "#653FFE",
            },
          }}
        />
      </PopoverContent>
    </Popover>
  );
};

// custom TextArea
const TextArea = ({
  className,
  status,
  id,
  inputSize = "md",
  ...props
}: TextAreaProps) => {
  const generatedId = React.useId();
  const textAreaId = id ?? generatedId;
  const classes = cn(
    Object.values(baseInputStyles),
    sizeStyles[inputSize],
    status && statusStyles[status.type],
    className,
  );

  return (
    <div className="grow">
      <div className="relative">
        <textarea
          id={textAreaId}
          className={cn(classes, "resize-none px-3 py-4")}
          {...props}
        />
        {status?.message && (
          <StatusMessage type={status.type} message={status.message} />
        )}
      </div>
    </div>
  );
};

export { TextArea, DateInput, Input };
export type { StatusProps };
