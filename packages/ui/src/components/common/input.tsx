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
    "peer h-12 w-full px-3 py-2 rounded-xl text-foreground transition-colors outline-none",
  text: "text-sm font-medium placeholder:text-muted-foreground",
  border: "bg-background border border-input",
  focus: "focus:outline-none focus:ring-0 focus:border-2 focus:border-ring",
  states: "disabled:bg-muted disabled:text-muted-foreground",
  caret: "caret-ring",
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
  "absolute top-1/2 -translate-y-1/2 flex items-center text-muted-foreground peer-disabled:text-muted-foreground pointer-events-none shrink-0 text-sm font-medium";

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

// 시간 선택 컴포넌트
const TimeSelector = ({
  hours,
  minutes,
  seconds,
  ampm,
  onHoursChange,
  onMinutesChange,
  onSecondsChange,
  onAmPmChange,
  showSeconds = false,
  is24Hour = false,
}: {
  hours: number;
  minutes: number;
  seconds: number;
  ampm: "AM" | "PM";
  onHoursChange: (hours: number) => void;
  onMinutesChange: (minutes: number) => void;
  onSecondsChange: (seconds: number) => void;
  onAmPmChange: (ampm: "AM" | "PM") => void;
  showSeconds?: boolean;
  is24Hour?: boolean;
}) => {
  const displayHours = is24Hour
    ? hours
    : hours === 0
      ? 12
      : hours > 12
        ? hours - 12
        : hours;

  return (
    <div className="border-t border-border p-4">
      <div className="text-sm font-medium mb-3 text-center">시간 선택</div>
      <div className="flex items-center justify-center gap-2">
        {/* 시간 */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center text-xs border border-border rounded hover:bg-accent hover:text-accent-foreground"
            onClick={() => {
              if (is24Hour) {
                onHoursChange(hours === 23 ? 0 : hours + 1);
              } else {
                const newHours = displayHours === 12 ? 1 : displayHours + 1;
                const actualHours =
                  ampm === "PM" && newHours !== 12
                    ? newHours + 12
                    : ampm === "AM" && newHours === 12
                      ? 0
                      : ampm === "PM" && newHours === 12
                        ? 12
                        : newHours;
                onHoursChange(actualHours);
              }
            }}
          >
            ▲
          </button>
          <div className="w-12 h-8 flex items-center justify-center text-sm font-mono border border-border rounded-md bg-background">
            {String(displayHours).padStart(2, "0")}
          </div>
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center text-xs border border-border rounded hover:bg-accent hover:text-accent-foreground"
            onClick={() => {
              if (is24Hour) {
                onHoursChange(hours === 0 ? 23 : hours - 1);
              } else {
                const newHours = displayHours === 1 ? 12 : displayHours - 1;
                const actualHours =
                  ampm === "PM" && newHours !== 12
                    ? newHours + 12
                    : ampm === "AM" && newHours === 12
                      ? 0
                      : ampm === "PM" && newHours === 12
                        ? 12
                        : newHours;
                onHoursChange(actualHours);
              }
            }}
          >
            ▼
          </button>
        </div>

        <span className="text-lg font-bold">:</span>

        {/* 분 */}
        <div className="flex flex-col items-center">
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center text-xs border border-border rounded hover:bg-accent hover:text-accent-foreground"
            onClick={() => onMinutesChange(minutes === 59 ? 0 : minutes + 1)}
          >
            ▲
          </button>
          <div className="w-12 h-8 flex items-center justify-center text-sm font-mono border border-border rounded-md bg-background">
            {String(minutes).padStart(2, "0")}
          </div>
          <button
            type="button"
            className="w-8 h-8 flex items-center justify-center text-xs border border-border rounded hover:bg-accent hover:text-accent-foreground"
            onClick={() => onMinutesChange(minutes === 0 ? 59 : minutes - 1)}
          >
            ▼
          </button>
        </div>

        {showSeconds && (
          <>
            <span className="text-lg font-bold">:</span>
            {/* 초 */}
            <div className="flex flex-col items-center">
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center text-xs border border-border rounded hover:bg-accent hover:text-accent-foreground"
                onClick={() =>
                  onSecondsChange(seconds === 59 ? 0 : seconds + 1)
                }
              >
                ▲
              </button>
              <div className="w-12 h-8 flex items-center justify-center text-sm font-mono border border-border rounded-md bg-background">
                {String(seconds).padStart(2, "0")}
              </div>
              <button
                type="button"
                className="w-8 h-8 flex items-center justify-center text-xs border border-border rounded hover:bg-accent hover:text-accent-foreground"
                onClick={() =>
                  onSecondsChange(seconds === 0 ? 59 : seconds - 1)
                }
              >
                ▼
              </button>
            </div>
          </>
        )}

        {!is24Hour && (
          <div className="flex flex-col items-center ml-2">
            <button
              type="button"
              className="w-12 h-16 flex items-center justify-center text-xs border border-border rounded hover:bg-accent hover:text-accent-foreground"
              onClick={() => onAmPmChange(ampm === "AM" ? "PM" : "AM")}
            >
              {ampm}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// custom DateInput (forwardRef 사용)
export interface DateInputProps extends InputProps {
  variants?: "default" | "ghost";
  onSelectDate: (date: Date | undefined) => void;
  showMonthYearDropdowns?: boolean;
  yearRange?: number;
  initialValue?: Date;
  minDate?: Date;
  maxDate?: Date;
  enableTimeSelection?: boolean;
  showSeconds?: boolean;
  is24Hour?: boolean;
  dateTimeFormat?: string;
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
      enableTimeSelection = false,
      showSeconds = false,
      is24Hour = false,
      dateTimeFormat,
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

    // 초기 날짜 설정 로직 개선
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
    const handleDateSelect = (selectedDate: Date | undefined) => {
      if (selectedDate) {
        const newDate = new Date(selectedDate);
        if (enableTimeSelection) {
          newDate.setHours(hours);
          newDate.setMinutes(minutes);
          newDate.setSeconds(seconds);
        }
        setDate(newDate);
        onSelectDate(newDate);

        if (!enableTimeSelection) {
          setCalendarOpen(false);
        }
      }
    };

    // 시간 변경 핸들러들
    const handleTimeChange = () => {
      const newDate = new Date(date);
      newDate.setHours(hours);
      newDate.setMinutes(minutes);
      newDate.setSeconds(seconds);
      setDate(newDate);
      onSelectDate(newDate);
    };

    const handleHoursChange = (newHours: number) => {
      setHours(newHours);
      if (!is24Hour) {
        setAmPm(newHours >= 12 ? "PM" : "AM");
      }
      // 시간 변경 후 즉시 반영
      setTimeout(handleTimeChange, 0);
    };

    const handleMinutesChange = (newMinutes: number) => {
      setMinutes(newMinutes);
      setTimeout(handleTimeChange, 0);
    };

    const handleSecondsChange = (newSeconds: number) => {
      setSeconds(newSeconds);
      setTimeout(handleTimeChange, 0);
    };

    const handleAmPmChange = (newAmPm: "AM" | "PM") => {
      setAmPm(newAmPm);
      const newHours = newAmPm === "PM" ? (hours % 12) + 12 : hours % 12;
      setHours(newHours);
      setTimeout(handleTimeChange, 0);
    };

    // 확인 버튼 핸들러
    const handleConfirm = () => {
      const finalDate = new Date(date);
      finalDate.setHours(hours);
      finalDate.setMinutes(minutes);
      finalDate.setSeconds(seconds);
      setDate(finalDate);
      onSelectDate(finalDate);
      setCalendarOpen(false);
    };

    // value가 변경되면 date 상태 업데이트
    useEffect(() => {
      if (value && value instanceof Date) {
        const newDate = value as Date;
        setDate(newDate);
        if (enableTimeSelection) {
          setHours(newDate.getHours());
          setMinutes(newDate.getMinutes());
          setSeconds(newDate.getSeconds());
          setAmPm(newDate.getHours() >= 12 ? "PM" : "AM");
        }
      }
    }, [value, enableTimeSelection]);

    // 날짜 비활성화 함수
    const combinedDisabled = (date: Date) => {
      if (minDate && date < minDate) return true;
      if (maxDate && date > maxDate) return true;
      return false;
    };

    // 표시 형식 결정
    const getDisplayValue = () => {
      if (!date) return "";

      if (enableTimeSelection) {
        if (dateTimeFormat) {
          return format(date, dateTimeFormat);
        }
        const timeFormat = is24Hour
          ? showSeconds
            ? "HH:mm:ss"
            : "HH:mm"
          : showSeconds
            ? "hh:mm:ss a"
            : "hh:mm a";
        return format(date, `yyyy-MM-dd ${timeFormat}`);
      }

      return format(date, "yyyy-MM-dd");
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
              value={getDisplayValue()}
              className={cn({
                "focus: border-2 border-ring outline-none ring-0": calendarOpen,
              })}
              suffix={<IoCalendarOutline className="h-full w-full" />}
            />
          </PopoverTrigger>

          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              defaultMonth={date}
              onSelect={handleDateSelect}
              showMonthYearDropdowns={showMonthYearDropdowns}
              yearRange={yearRange}
              minDate={minDate}
              maxDate={maxDate}
              disabled={combinedDisabled}
              modifiersStyles={{
                selected: {
                  backgroundColor: "hsl(var(--primary))",
                },
              }}
            />
            {enableTimeSelection && (
              <>
                <TimeSelector
                  hours={hours}
                  minutes={minutes}
                  seconds={seconds}
                  ampm={ampm}
                  onHoursChange={handleHoursChange}
                  onMinutesChange={handleMinutesChange}
                  onSecondsChange={handleSecondsChange}
                  onAmPmChange={handleAmPmChange}
                  showSeconds={showSeconds}
                  is24Hour={is24Hour}
                />
                <div className="border-t border-border p-3">
                  <button
                    type="button"
                    className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 transition-colors"
                    onClick={handleConfirm}
                  >
                    확인
                  </button>
                </div>
              </>
            )}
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
            value={getDisplayValue()}
            className={cn({
              "focus: border-2 border-ring outline-none ring-0": calendarOpen,
            })}
            suffix={<IoCalendarOutline className="h-full w-full" />}
          />
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            defaultMonth={date}
            onSelect={handleDateSelect}
            showMonthYearDropdowns={showMonthYearDropdowns}
            yearRange={yearRange}
            minDate={minDate}
            maxDate={maxDate}
            disabled={combinedDisabled}
          />
          {enableTimeSelection && (
            <>
              <TimeSelector
                hours={hours}
                minutes={minutes}
                seconds={seconds}
                ampm={ampm}
                onHoursChange={handleHoursChange}
                onMinutesChange={handleMinutesChange}
                onSecondsChange={handleSecondsChange}
                onAmPmChange={handleAmPmChange}
                showSeconds={showSeconds}
                is24Hour={is24Hour}
              />
              <div className="border-t border-border p-3">
                <button
                  type="button"
                  className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 transition-colors"
                  onClick={handleConfirm}
                >
                  확인
                </button>
              </div>
            </>
          )}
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
  fullWidth?: boolean; // 새로운 prop 추가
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
      fullWidth = false,
      ...props
    },
    ref,
  ) => {
    const [calendarOpen, setCalendarOpen] = useToggle(false);

    // 로딩 상태일 때 스켈레톤 렌더링
    if (isLoading) {
      return (
        <div className={cn(fullWidth && "w-full")}>
          <Input
            type="text"
            placeholder={placeholder}
            isLoading={true}
            skeletonProps={skeletonProps}
            status={status}
            className={cn(fullWidth && "w-full")}
            {...props}
          />
        </div>
      );
    }

    const [dateRange, setDateRange] = useState<DateRange | undefined>(
      initialDateRange,
    );

    // 캘린더가 표시될 월을 관리하는 state
    const [displayMonth, setDisplayMonth] = useState<Date>(() => {
      return initialDateRange?.from || new Date();
    });

    // 날짜 범위 선택 핸들러
    const handleSelect = (selectedRange: DateRange | undefined) => {
      // 완전한 범위(from, to 모두 선택됨)가 이미 있는 상태에서
      // 캘린더를 다시 열어 새로운 날짜를 클릭한 경우
      if (
        dateRange?.from &&
        dateRange?.to &&
        selectedRange?.from &&
        !selectedRange?.to
      ) {
        // 기존 범위를 완전히 reset하고 새로운 from으로 시작
        const resetRange = { from: selectedRange.from, to: undefined };
        setDateRange(resetRange);
        setDisplayMonth(selectedRange.from);
        onSelectDateRange(resetRange);
        return;
      }

      setDateRange(selectedRange);

      // 새로운 범위가 선택되면 display month를 from 날짜의 월로 업데이트
      if (selectedRange?.from) {
        setDisplayMonth(selectedRange.from);
      }

      // from과 to 모두 선택되면 캘린더 닫기
      if (selectedRange?.from && selectedRange?.to) {
        setCalendarOpen(false);
      }

      onSelectDateRange(selectedRange);
    };

    // 캘린더가 열릴 때 display month 업데이트
    const handleCalendarOpen = (open: boolean) => {
      if (open) {
        // 캘린더를 열 때 선택된 날짜가 있으면 해당 월로, 없으면 현재 월로 설정
        setDisplayMonth(dateRange?.from || new Date());
      }
      setCalendarOpen(open);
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
      <div className={cn(fullWidth && "w-full")}>
        <Popover open={calendarOpen} onOpenChange={handleCalendarOpen}>
          <PopoverTrigger className={cn(fullWidth && "w-full")}>
            <Input
              {...props}
              type="text"
              readOnly
              ref={ref}
              value={getDisplayValue()}
              placeholder={placeholder}
              className={cn(className, fullWidth && "w-full", {
                "focus: border-2 border-ring outline-none ring-0": calendarOpen,
              })}
              suffix={<IoCalendarOutline className="h-full w-full" />}
              status={status}
            />
          </PopoverTrigger>

          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="range"
              selected={dateRange}
              defaultMonth={displayMonth}
              month={displayMonth}
              onMonthChange={setDisplayMonth}
              onSelect={handleSelect}
              showMonthYearDropdowns={showMonthYearDropdowns}
              yearRange={yearRange}
              multiSelect={true}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
      </div>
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
export type { StatusProps, InputProps, DateRange };
