import React from "react";
import { Text } from "./text";

interface LegendItem {
  /** 범례 항목의 고유 키 */
  key: string;
  /** 표시할 라벨 텍스트 */
  label: string;
  /** 색상 (hex, rgb, 또는 CSS 색상명) */
  colorClass: string;
  /** 선택 여부 (옵션) */
  isSelected?: boolean;
  /** 비활성화 여부 (옵션) */
  disabled?: boolean;
}

interface LegendProps {
  /** 범례 항목들 */
  items: LegendItem[];
  /** 클릭 이벤트 핸들러 */
  onItemClick?: (item: LegendItem) => void;
  /** 범례 방향 (기본값: horizontal) */
  direction?: "horizontal" | "vertical";
  /** 커스텀 CSS 클래스 */
  className?: string;
  /** 아이템 간 간격 */
  gap?: "xs" | "sm" | "md" | "lg" | "none";
  /** 인디케이터 모양 */
  indicator?: "circle" | "square" | "line";
  /** 인디케이터 크기 */
  indicatorSize?: "sm" | "md" | "lg";
}

const gapStyles = {
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-3",
  lg: "gap-4",
  none: "",
};

const indicatorSizes = {
  circle: {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-4 h-4",
  },
  square: {
    sm: "w-2 h-2",
    md: "w-3 h-3",
    lg: "w-4 h-4",
  },
  line: {
    sm: "w-4 h-0.5",
    md: "w-5 h-1",
    lg: "w-6 h-1",
  },
};

const Legend: React.FC<LegendProps> = ({
  items,
  onItemClick,
  direction = "horizontal",
  className = "",
  gap = "md",
  indicator = "circle",
  indicatorSize = "md",
}) => {
  const containerClass =
    direction === "horizontal"
      ? `flex flex-wrap items-center ${gapStyles[gap]}`
      : `flex flex-col ${gapStyles[gap]}`;

  const indicatorClass = `${indicatorSizes[indicator][indicatorSize]} ${
    indicator === "circle"
      ? "rounded-full"
      : indicator === "square"
        ? "rounded-sm"
        : "rounded-full"
  } flex-shrink-0`;

  return (
    <div
      className={`${containerClass} ${className}`}
      role="list"
      aria-label="범례"
    >
      {items.map((item) => (
        <div
          key={item.key}
          className={`flex items-center gap-1.5 ${
            onItemClick && !item.disabled
              ? "cursor-pointer hover:opacity-80"
              : ""
          } ${item.disabled ? "opacity-50" : ""} ${
            item.isSelected ? "font-medium" : ""
          }`}
          onClick={() => {
            if (onItemClick && !item.disabled) {
              onItemClick(item);
            }
          }}
          role="listitem"
          tabIndex={onItemClick && !item.disabled ? 0 : undefined}
          onKeyDown={(e) => {
            if (
              (e.key === "Enter" || e.key === " ") &&
              onItemClick &&
              !item.disabled
            ) {
              e.preventDefault();
              onItemClick(item);
            }
          }}
          aria-label={`${item.label} 범례 항목${item.isSelected ? " (선택됨)" : ""}`}
        >
          {/* 색상 인디케이터 */}
          <div
            className={`${indicatorClass} ${item.colorClass}`}
            aria-hidden="true"
          />

          {/* 라벨 텍스트 */}
          <Text
            size="sm"
            className={`${
              item.isSelected ? "font-medium text-gray-900" : "text-gray-700"
            } select-none`}
          >
            {item.label}
          </Text>
        </div>
      ))}
    </div>
  );
};

export { Legend };
export type { LegendItem, LegendProps };
