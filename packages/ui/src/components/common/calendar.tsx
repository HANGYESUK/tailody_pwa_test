import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker, SelectSingleEventHandler } from "react-day-picker";
import { ko } from "date-fns/locale";
import { buttonVariants } from "./button";
import { cn } from "../../lib/utils";
import { Select } from "./select";

export type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  showMonthYearDropdowns?: boolean;
  yearRange?: number;
  multiSelect?: boolean;
  numberOfMonths?: number;
  startYear?: number;
  minDate?: Date; // 최소 선택 가능 날짜
  maxDate?: Date; // 최대 선택 가능 날짜
};

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  showMonthYearDropdowns = true,
  yearRange = 100,
  multiSelect = false,
  numberOfMonths = 1,
  startYear = 1900,
  minDate,
  maxDate,
  ...props
}: CalendarProps) {
  // 오늘 날짜
  const today = new Date();

  // 현재 표시 중인 월과 년도 상태 관리
  const [month, setMonth] = React.useState<Date>(today);

  // 초기 선택 날짜를 오늘로 설정 (props에 selected가 없을 경우)
  const defaultProps = {
    ...props,
    defaultSelected: props.selected || today,
  };

  // 년도 선택 옵션 생성 (넓은 범위의 년도 제공)
  const currentYear = today.getFullYear();
  const endYear = currentYear + 50; // 현재 년도로부터 50년 후까지

  const years = Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => startYear + i,
  );

  // minDate와 maxDate를 고려한 필터링된 년도 옵션
  const filteredYears = years.filter((year) => {
    if (minDate && year < minDate.getFullYear()) return false;
    if (maxDate && year > maxDate.getFullYear()) return false;
    if (!maxDate && year > currentYear) return false;
    return true;
  });

  // 월 선택 옵션
  const months = [
    { value: "0", label: "1월" },
    { value: "1", label: "2월" },
    { value: "2", label: "3월" },
    { value: "3", label: "4월" },
    { value: "4", label: "5월" },
    { value: "5", label: "6월" },
    { value: "6", label: "7월" },
    { value: "7", label: "8월" },
    { value: "8", label: "9월" },
    { value: "9", label: "10월" },
    { value: "10", label: "11월" },
    { value: "11", label: "12월" },
  ];

  // minDate와 maxDate를 고려한 필터링된 월 옵션
  const filteredMonths = months.filter((_, index) => {
    const currentYear = month.getFullYear();

    if (
      minDate &&
      currentYear === minDate.getFullYear() &&
      index < minDate.getMonth()
    ) {
      return false;
    }

    if (
      maxDate &&
      currentYear === maxDate.getFullYear() &&
      index > maxDate.getMonth()
    ) {
      return false;
    }

    return true;
  });

  // 날짜 비활성화 함수 (min/max 범위 외의 날짜 비활성화)
  const isDateDisabled = (date: Date) => {
    if (minDate && date < minDate) return true;
    if (maxDate && date > maxDate) return true;
    return false;
  };

  // 년도 변경 핸들러
  const handleYearChange = (year: string) => {
    const newDate = new Date(month);
    newDate.setFullYear(parseInt(year));
    setMonth(newDate);
  };

  // 월 변경 핸들러
  const handleMonthChange = (monthIndex: string) => {
    const newDate = new Date(month);
    newDate.setMonth(parseInt(monthIndex));
    setMonth(newDate);
  };

  return (
    <div className="space-y-4">
      {/* 년도 및 월 선택 드롭다운 - showMonthYearDropdowns가 true일 때만 표시 */}
      {showMonthYearDropdowns && (
        <div className="flex space-x-2">
          <Select
            value={month.getFullYear().toString()}
            onValueChange={handleYearChange}
            options={filteredYears.map((year) => ({
              value: year.toString(),
              label: `${year}년`,
            }))}
            className="w-1/2"
          />
          <Select
            value={month.getMonth().toString()}
            onValueChange={handleMonthChange}
            options={filteredMonths}
            className="w-1/2"
          />
        </div>
      )}

      <DayPicker
        locale={ko}
        showOutsideDays={showOutsideDays}
        className={cn("p-3 w-full", className)}
        month={month}
        today={today}
        onMonthChange={setMonth}
        numberOfMonths={multiSelect ? numberOfMonths : 1}
        fromDate={minDate}
        toDate={maxDate}
        disabled={isDateDisabled}
        classNames={{
          months:
            "flex flex-col w-full sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
          month: "space-y-4 w-full",
          caption: "flex justify-center pt-1 relative items-center",
          caption_label: "text-sm font-medium",
          nav: "space-x-1 flex items-center",
          nav_button: cn(
            buttonVariants({ variant: "outline" }),
            "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100",
          ),
          nav_button_previous: "absolute left-1",
          nav_button_next: "absolute right-1",
          table: "w-full border-collapse space-y-1",
          head_row: "flex w-full",
          head_cell:
            "text-muted-foreground rounded-md w-full font-normal text-[0.8rem]",
          row: "flex w-full mt-2",
          cell: cn(
            "relative p-0 text-center text-sm flex-1 focus-within:relative focus-within:z-20 [&:has([aria-selected])]:bg-primary/10 [&:has([aria-selected].day-outside)]:bg-primary/5 [&:has([aria-selected].day-range-end)]:rounded-r-md",
            props.mode === "range"
              ? "[&:has(>.day-range-end)]:rounded-r-md [&:has(>.day-range-start)]:rounded-l-md first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md"
              : "[&:has([aria-selected])]:rounded-md",
          ),
          day: cn(
            buttonVariants({ variant: "ghost" }),
            "h-8 w-8 p-0 font-normal aria-selected:opacity-100",
          ),
          day_range_start: "day-range-start",
          day_range_end: "day-range-end",
          day_selected:
            "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground", // 선택된 날짜를 primary 색상으로 변경
          day_outside:
            "day-outside text-muted-foreground aria-selected:bg-primary/90 aria-selected:text-primary-foreground", // 선택된 바깥 날짜도 primary 색상 적용
          day_disabled: "text-muted-foreground opacity-50",
          day_range_middle:
            "aria-selected:bg-primary/20 aria-selected:text-primary",
          day_hidden: "invisible",
          ...classNames,
        }}
        components={{
          IconLeft: () => <ChevronLeft className="h-4 w-4" />,
          IconRight: () => <ChevronRight className="h-4 w-4" />,
        }}
        {...defaultProps}
      />
    </div>
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
