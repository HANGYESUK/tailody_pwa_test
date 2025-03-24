"use client";

import React, { forwardRef, useEffect, useState } from "react";
import { IoCalendarOutline } from "react-icons/io5";
import { useToggle } from "react-use";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { cn } from "../../lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Calendar } from "./calendar";
import { DateRange } from "react-day-picker";
import { format } from "date-fns/format";
import { cva, VariantProps } from "class-variance-authority";
import { Skeleton } from "./skeleton";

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
  isLoading?: boolean;
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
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
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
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
 * 기본 입력 필드 컴포넌트 - react-hook-form과 호환되도록 forwardRef 사용
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      prefix,
      suffix,
      className,
      type,
      status,
      id,
      inputSize = "md",
      isLoading = false,
      skeletonProps,
      ...props
    },
    ref,
  ) => {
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

    // 스켈레톤 UI 렌더링
    if (isLoading) {
      return (
        <div className={cn("grow", status?.message && "pb-4")}>
          <Skeleton
            className={cn(
              sizeStyles[inputSize],
              "w-full rounded-xl",
              skeletonProps?.className,
            )}
            {...skeletonProps}
          />
          {status?.message && (
            <div className="h-4 mt-1 invisible">스페이서</div>
          )}
        </div>
      );
    }

    /**
     * 아이콘 렌더링 함수
     */
    const renderIcon = (
      position: "left" | "right",
      content: React.ReactNode,
    ) => (
      <div
        className={cn(iconStyle, position === "left" ? "left-3" : "right-3")}
      >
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
              ref={ref}
              {...props}
            />
          ) : (
            <input
              type={type}
              id={inputId}
              className={classes}
              autoComplete={undefined}
              ref={ref}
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
  },
);

// 컴포넌트 이름 설정
Input.displayName = "Input";

// custom PasswordInput (forwardRef 사용)
export const PasswordInput = forwardRef<HTMLInputElement, InputProps>(
  (props, ref) => {
    const [currentType, setCurrentType] = useState("password");
    const Icon = currentType === "password" ? IoMdEyeOff : IoMdEye;

    // 로딩 상태일 때 스켈레톤 렌더링
    if (props.isLoading) {
      return (
        <Input
          {...props}
          type={currentType}
          ref={ref}
          isLoading={true}
          skeletonProps={props.skeletonProps}
        />
      );
    }

    return (
      <Input
        {...props}
        type={currentType}
        ref={ref}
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
  },
);

PasswordInput.displayName = "PasswordInput";

// custom DateInput (forwardRef 사용)
export interface DateInputProps extends InputProps {
  variants?: "default" | "ghost";
  onSelectDate: (date: Date | undefined) => void;
  showMonthYearDropdowns?: boolean;
  yearRange?: number;
  initialValue?: Date;
  minDate?: Date; // 최소 선택 가능 날짜 추가
  maxDate?: Date; // 최대 선택 가능 날짜 추가
  enableTimeSelection?: boolean;
}

const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
  (
    {
      variants = "default",
      onSelectDate,
      showMonthYearDropdowns = true,
      yearRange = 10,
      placeholder,
      value,
      initialValue,
      minDate,
      maxDate,
      enableTimeSelection,
      isLoading = false,
      skeletonProps,
      ...props
    },
    ref,
  ) => {
    const [calendarOpen, setCalendarOpen] = useToggle(false);

    // 로딩 상태일 때 스켈레톤 렌더링
    if (isLoading) {
      return (
        <Input
          type="date"
          placeholder={placeholder}
          isLoading={true}
          skeletonProps={skeletonProps}
          {...props}
        />
      );
    }

    // 초기 날짜 설정 로직 개선: initialValue -> value -> 오늘 날짜 순서로 우선순위 부여
    const today = new Date();
    const [date, setDate] = useState<Date>(initialValue || today);
    const [hours, setHours] = useState<number>(
      initialValue ? initialValue.getHours() : today.getHours(),
    );
    const [minutes, setMinutes] = useState<number>(
      initialValue ? initialValue.getMinutes() : today.getMinutes(),
    );
    const [seconds, setSeconds] = useState<number>(
      initialValue ? initialValue.getSeconds() : today.getSeconds(),
    );
    const [ampm, setAmPm] = useState<"AM" | "PM">(
      initialValue
        ? initialValue.getHours() >= 12
          ? "PM"
          : "AM"
        : today.getHours() >= 12
          ? "PM"
          : "AM",
    );

    // 날짜 선택 핸들러
    const handleSelect = (selectedDate: Date | undefined) => {
      if (selectedDate) {
        if (enableTimeSelection) {
          const newDate = new Date(selectedDate);

          newDate.setHours(hours);
          newDate.setMinutes(minutes);
          newDate.setSeconds(seconds);
          setDate(newDate);
          onSelectDate(newDate);
        } else {
          setDate(selectedDate);
          onSelectDate(selectedDate);
        }
      }
      if (!enableTimeSelection) {
        setCalendarOpen(false);
      }
      setCalendarOpen(false);
      onSelectDate(selectedDate);
    };

    // value가 변경되면 date 상태 업데이트
    useEffect(() => {
      if (value && value instanceof Date) {
        setDate(value as Date);
      }
    }, [value]);

    // 날짜 비활성화 함수 조합 - 사용자 정의 함수와 min/max 제한 결합
    const combinedDisabled = (date: Date) => {
      // minDate 체크
      if (minDate && date < minDate) return true;

      // maxDate 체크
      if (maxDate && date > maxDate) return true;

      return false;
    };

    if (variants === "ghost") {
      return (
        <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
          <PopoverTrigger>
            <span className="relative">{placeholder}</span>
            <Input
              {...props}
              type="date"
              readOnly
              ref={ref}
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
              onSelect={handleSelect}
              showMonthYearDropdowns={showMonthYearDropdowns}
              yearRange={yearRange}
              minDate={minDate}
              maxDate={maxDate}
              disabled={combinedDisabled}
              modifiersStyles={{
                selected: {
                  backgroundColor: "#000000",
                },
              }}
            />
          </PopoverContent>
        </Popover>
      );
    }
    return (
      <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
        <PopoverTrigger>
          <Input
            {...props}
            type="date"
            readOnly
            ref={ref}
            value={date ? format(date, "yyyy-MM-dd") : ""}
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
            onSelect={handleSelect}
            showMonthYearDropdowns={showMonthYearDropdowns}
            yearRange={yearRange}
            minDate={minDate}
            maxDate={maxDate}
            disabled={combinedDisabled}
          />
        </PopoverContent>
      </Popover>
    );
  },
);

DateInput.displayName = "DateInput";

export interface DateRangeInputProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "prefix" | "suffix" | "value" | "onChange"
  > {
  onSelectDateRange: (dateRange: DateRange | undefined) => void;
  initialDateRange?: DateRange;
  showMonthYearDropdowns?: boolean;
  yearRange?: number;
  dateFormat?: string;
  placeholder?: string;
  className?: string;
  status?: StatusProps;
  isLoading?: boolean;
  skeletonProps?: React.HTMLAttributes<HTMLDivElement>;
}

const DateRangeInput = forwardRef<HTMLInputElement, DateRangeInputProps>(
  (
    {
      onSelectDateRange,
      initialDateRange,
      showMonthYearDropdowns = true,
      yearRange = 10,
      dateFormat = "yyyy.MM.dd",
      placeholder = "날짜 범위 선택",
      className,
      status,
      isLoading = false,
      skeletonProps,
      ...props
    },
    ref,
  ) => {
    const [calendarOpen, setCalendarOpen] = useToggle(false);

    // 로딩 상태일 때 스켈레톤 렌더링
    if (isLoading) {
      return (
        <Input
          type="text"
          placeholder={placeholder}
          isLoading={true}
          skeletonProps={skeletonProps}
          status={status}
          {...props}
        />
      );
    }

    const [dateRange, setDateRange] = useState<DateRange | undefined>(
      initialDateRange,
    );

    // 날짜 범위 선택 핸들러
    const handleSelect = (selectedRange: DateRange | undefined) => {
      setDateRange(selectedRange);
      if (selectedRange?.from && selectedRange?.to) {
        setCalendarOpen(false);
      }
      onSelectDateRange(selectedRange);
    };

    // 날짜 범위 표시 텍스트
    const getDisplayValue = () => {
      if (!dateRange?.from) return "";

      if (dateRange.to) {
        return `${format(dateRange.from, dateFormat)} - ${format(dateRange.to, dateFormat)}`;
      }

      return format(dateRange.from, dateFormat);
    };

    return (
      <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
        <PopoverTrigger>
          <Input
            {...props}
            type="text"
            readOnly
            ref={ref}
            value={getDisplayValue()}
            placeholder={placeholder}
            className={cn(className, {
              "focus: border-2 border-brand-400 outline-none ring-0":
                calendarOpen,
            })}
            suffix={<IoCalendarOutline className="h-full w-full" />}
            status={status}
          />
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="range"
            selected={dateRange}
            defaultMonth={dateRange?.from}
            onSelect={handleSelect}
            showMonthYearDropdowns={showMonthYearDropdowns}
            yearRange={yearRange}
            multiSelect={true}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    );
  },
);

DateRangeInput.displayName = "DateRangeInput";

// custom TextArea (forwardRef 사용)
const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      className,
      status,
      id,
      inputSize = "md",
      isLoading = false,
      skeletonProps,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const textAreaId = id ?? generatedId;
    const classes = cn(
      Object.values(baseInputStyles),
      sizeStyles[inputSize],
      status && statusStyles[status.type],
      className,
    );

    // rows 속성 기본값 설정 (3줄)
    const rows = props.rows || 3;
    const skeletonHeight = rows * 24; // 각 줄 높이를 24px로 계산

    // 스켈레톤 UI 렌더링
    if (isLoading) {
      return (
        <div className="grow">
          <Skeleton
            className={cn(
              "w-full rounded-xl",
              {
                "h-24": rows === 3,
                "h-32": rows === 4,
                "h-40": rows === 5,
                "h-48": rows === 6,
                "h-56": rows > 6,
              },
              skeletonProps?.className,
            )}
            style={
              skeletonProps?.style ||
              (rows > 6 ? { height: `${skeletonHeight}px` } : {})
            }
            {...skeletonProps}
          />
          {status?.message && (
            <div className="h-4 mt-1 invisible">스페이서</div>
          )}
        </div>
      );
    }

    return (
      <div className="grow">
        <div className="relative">
          <textarea
            id={textAreaId}
            className={cn(classes, "resize-none px-3 py-4")}
            ref={ref}
            {...props}
          />
          {status?.message && (
            <StatusMessage type={status.type} message={status.message} />
          )}
        </div>
      </div>
    );
  },
);

TextArea.displayName = "TextArea";

export { TextArea, DateInput, DateRangeInput, Input };
export type { StatusProps, InputProps };
