"use client";

import React, { useState } from "react";
import { IoCalendarOutline } from "react-icons/io5";

import { useToggle } from "react-use";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { cn } from "../../lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Calendar } from "./calendar";

/**
 * 기본 입력 필드 스타일 설정
 * wrapper: 입력 필드의 기본 레이아웃
 * text: 텍스트 관련 스타일
 * border: 테두리 관련 스타일
 * focus: 포커스 상태 스타일
 * states: 비활성화 상태 스타일
 * caret: 커서 스타일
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

// 날짜 입력 필드용 스타일 (focus 스타일 제외)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { focus, ...dateInputStyles } = baseInputStyles;

// 아이콘 공통 스타일
const iconStyle =
  "absolute top-1/2 -translate-y-1/2 flex items-center text-neutral-400 peer-disabled:text-neutral-200 pointer-events-none shrink-0 text-sm font-medium";

// 에러 메시지 스타일
const errorMessageStyle =
  "ml-1 mt-1 text-start text-xs font-medium text-danger-500";

// 기본 props 인터페이스
interface BaseProps {
  error?: string;
  id?: string;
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
 * 에러 메시지를 표시하는 컴포넌트
 */
const ErrorMessage = ({ error }: { error: string }) => (
  <p
    className={cn(errorMessageStyle, "absolute")}
    style={{ letterSpacing: "-0.36px" }}
  >
    {error}
  </p>
);

/**
 * 기본 입력 필드 컴포넌트
 * @param Text - 입력 필드 레이블
 * @param prefix - 입력 필드 앞에 표시될 요소
 * @param suffix - 입력 필드 뒤에 표시될 요소
 * @param type - 입력 필드 타입
 * @param error - 에러 메시지
 */
const Input = ({
  prefix,
  suffix,
  className,
  type,
  error,
  id,
  ...props
}: InputProps) => {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;

  const classes = cn(
    Object.values(type === "date" ? dateInputStyles : baseInputStyles),
    prefix && "pl-10",
    suffix && "pr-10",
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
    <div className={cn("grow", error && "pb-4")}>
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

      {error && <ErrorMessage error={error} />}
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
const TextArea = ({ className, error, id, ...props }: TextAreaProps) => {
  const generatedId = React.useId();
  const textAreaId = id ?? generatedId;
  const classes = cn(Object.values(baseInputStyles), className);

  return (
    <div className="grow">
      <div className="relative">
        <textarea
          id={textAreaId}
          className={cn(classes, "resize-none px-3 py-4")}
          {...props}
        />
        {error && <ErrorMessage error={error} />}
      </div>
    </div>
  );
};

export { TextArea, DateInput, Input };
