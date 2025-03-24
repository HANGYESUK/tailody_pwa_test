import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Calendar } from "../../common"; // Calendar 컴포넌트 임포트
import { addDays } from "date-fns";

const meta = {
  title: "UI/Calendar",
  component: Calendar,
  parameters: {
    layout: "centered",
    controls: {
      exclude: ["asChild", "ref"],
    },
  },
  tags: ["autodocs"],
  argTypes: {
    mode: {
      control: "select",
      options: ["single", "multiple", "range", "default"],
      description: "Selection mode of the calendar",
    },
    selected: {
      control: "date",
      description:
        "Selected date(s). 지정하지 않으면 오늘 날짜가 기본 선택됩니다.",
    },
    showMonthYearDropdowns: {
      control: "boolean",
      description: "Show dropdowns for month and year selection",
      defaultValue: true,
    },
    yearRange: {
      control: "number",
      description:
        "Range of years to display in the year dropdown (±n from current year)",
      defaultValue: 10,
    },
    multiSelect: {
      control: "boolean",
      description: "Enable multiple months display",
      defaultValue: false,
    },
    numberOfMonths: {
      control: "number",
      description: "Number of months to display when multiSelect is enabled",
      defaultValue: 1,
    },
    disabled: {
      control: "boolean",
      description: "Disabled state",
    },
    showOutsideDays: {
      control: "boolean",
      description: "Show days from previous/next months",
      defaultValue: true,
    },
    onSelect: { action: "date selected" },
  },
} satisfies Meta<typeof Calendar>;

export default meta;

type Story = StoryObj<typeof Calendar>;

export const Default: Story = {
  args: {
    mode: "single",
    // 기본 선택 날짜를 설정하지 않아도 Calendar 컴포넌트에서 오늘 날짜를 자동 선택함
  },
  parameters: {
    docs: {
      description: {
        story: "기본 캘린더 뷰입니다. 오늘 날짜가 자동으로 선택됩니다.",
      },
    },
  },
};

export const WithSpecificSelectedDate: Story = {
  args: {
    mode: "single",
    selected: new Date(2025, 2, 15), // 2025년 3월 15일
  },
  parameters: {
    docs: {
      description: {
        story:
          "특정 날짜가 선택된 캘린더입니다. 선택된 날짜는 검은색 배경에 흰색 텍스트로 표시됩니다.",
      },
    },
  },
};

export const RangeSelection: Story = {
  args: {
    mode: "range",
    selected: {
      from: new Date(),
      to: addDays(new Date(), 7),
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "날짜 범위를 선택할 수 있는 캘린더입니다. 오늘부터 7일 후까지의 범위가 선택되어 있습니다.",
      },
    },
  },
};

export const MultipleSelection: Story = {
  args: {
    mode: "multiple",
    selected: [new Date(), addDays(new Date(), 3), addDays(new Date(), 7)],
  },
  parameters: {
    docs: {
      description: {
        story:
          "여러 날짜를 선택할 수 있는 캘린더입니다. 오늘, 3일 후, 7일 후의 날짜가 선택되어 있습니다.",
      },
    },
  },
};

export const WithMonthYearDropdowns: Story = {
  args: {
    mode: "single",
    showMonthYearDropdowns: true,
  },
  parameters: {
    docs: {
      description: {
        story: "월과 연도를 선택할 수 있는 드롭다운이 표시된 캘린더입니다.",
      },
    },
  },
};

export const WithoutMonthYearDropdowns: Story = {
  args: {
    mode: "single",
    showMonthYearDropdowns: false,
  },
  parameters: {
    docs: {
      description: {
        story: "월과 연도 선택 드롭다운이 숨겨진 캘린더입니다.",
      },
    },
  },
};

export const MultiSelectCalendar: Story = {
  args: {
    mode: "range",
    multiSelect: true,
    numberOfMonths: 2,
    selected: {
      from: new Date(),
      to: addDays(new Date(), 14),
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          "여러 월을 동시에 표시하는 캘린더입니다. 오늘부터 14일 후까지의 범위가 선택되어 있습니다.",
      },
    },
  },
};

export const CustomYearRange: Story = {
  args: {
    mode: "single",
    showMonthYearDropdowns: true,
    yearRange: 5, // 현재 연도 기준 ±5년까지만 표시
  },
  parameters: {
    docs: {
      description: {
        story: "연도 선택 범위가 현재 연도에서 ±5년으로 제한된 캘린더입니다.",
      },
    },
  },
};

export const DisabledState: Story = {
  args: {
    mode: "single",
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: "비활성화된 상태의 캘린더입니다. 날짜를 선택할 수 없습니다.",
      },
    },
  },
};

export const HideOutsideDays: Story = {
  args: {
    mode: "single",
    showOutsideDays: false,
  },
  parameters: {
    docs: {
      description: {
        story: "현재 월에 속하지 않는 날짜들이 표시되지 않는 캘린더입니다.",
      },
    },
  },
};
