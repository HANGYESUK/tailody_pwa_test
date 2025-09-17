// src/components/ScheduleMonthCalendar.tsx (날짜 처리 수정된 코드)
import React, { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin, { DateClickArg } from "@fullcalendar/interaction";
import { Legend } from "@repo/ui";
import { SAMPLE_SCHEDULE_DATA } from "@/pages/(manager)/(user)/scheduleManage/mockData";
import {
  ScheduleEvent,
  DayCounts,
  SCHEDULE_STATUS_ENUM,
} from "@/pages/(manager)/(user)/scheduleManage/types.ts";

// ==========================
// 상태 타입 정의
// ==========================
// 날짜 문자열 (YYYY-MM-DD) -> 카운트 맵
type CountsMap = Record<string, DayCounts>;

const ZERO_COUNTS: DayCounts = {
  waiting: 0,
  confirmed: 0,
  cancelled: 0,
  isUse: 0,
  completed: 0,
};

// 색상 세팅 - 키 이름 수정
const STATUS_META: { key: keyof DayCounts; label: string; color: string }[] = [
  { key: "waiting", label: "예약대기", color: "#b0b0b0" },
  { key: "confirmed", label: "예약확정", color: "#1f8ef1" },
  { key: "cancelled", label: "예약취소", color: "#ff4d4f" },
  { key: "isUse", label: "이용중", color: "#2ecc71" },
  { key: "completed", label: "이용완료", color: "#14532d" },
];

// enum 값을 DayCounts 키로 매핑하는 함수
const mapStatusToCountKey = (status: SCHEDULE_STATUS_ENUM): keyof DayCounts => {
  switch (status) {
    case SCHEDULE_STATUS_ENUM.WAITING:
      return "waiting";
    case SCHEDULE_STATUS_ENUM.CONFIRMED:
      return "confirmed";
    case SCHEDULE_STATUS_ENUM.CANCELED:
      return "cancelled";
    case SCHEDULE_STATUS_ENUM.ISUED:
      return "isUse";
    case SCHEDULE_STATUS_ENUM.COMPLETED:
      return "completed";
    default:
      return "waiting"; // 기본값
  }
};

// 로컬 날짜를 YYYY-MM-DD 형태로 변환하는 헬퍼 함수
const getLocalDateString = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

interface ScheduleCalendarProps {
  onDateClick?: (date: Date) => void;
  selectedStatuses?: SCHEDULE_STATUS_ENUM[];
}

// ==========================
// 컴포넌트
// ==========================
const ScheduleMonthCalendar: React.FC<ScheduleCalendarProps> = ({
  onDateClick,
  selectedStatuses = [
    SCHEDULE_STATUS_ENUM.WAITING,
    SCHEDULE_STATUS_ENUM.CONFIRMED,
    SCHEDULE_STATUS_ENUM.CANCELED,
    SCHEDULE_STATUS_ENUM.ISUED,
    SCHEDULE_STATUS_ENUM.COMPLETED,
  ],
}) => {
  const [scheduleData, setScheduleData] = useState<ScheduleEvent[]>([]);
  const [countsMap, setCountsMap] = useState<CountsMap>({});

  useEffect(() => {
    // 공통 데이터 소스 사용
    setScheduleData(SAMPLE_SCHEDULE_DATA);
  }, []);

  // ScheduleEvent 데이터를 DayCounts로 변환
  useEffect(() => {
    const counts: CountsMap = {};

    scheduleData.forEach((event) => {
      const dateStr = event.start.split("T")[0]; // YYYY-MM-DD 추출

      if (!counts[dateStr]) {
        counts[dateStr] = { ...ZERO_COUNTS };
      }

      // enum 값을 올바른 키로 매핑
      const countKey = mapStatusToCountKey(event.status);
      counts[dateStr][countKey]++;
    });

    setCountsMap(counts);
  }, [scheduleData]);

  // 날짜 클릭 핸들러
  const handleDateClick = (arg: DateClickArg) => {
    const clickedDate = new Date(arg.date);

    if (onDateClick) {
      onDateClick(clickedDate);
    }
  };

  // 선택된 상태만 필터링하여 표시
  const getFilteredCounts = (counts: DayCounts): DayCounts => {
    const filtered = { ...ZERO_COUNTS };

    selectedStatuses.forEach((status) => {
      const countKey = mapStatusToCountKey(status);
      if (countKey in counts) {
        filtered[countKey] = counts[countKey];
      }
    });

    return filtered;
  };

  return (
    <div>
      <style>{`
        thead {
          background: white !important;
          padding: 10px 0px !important;
        }
        tbody {
          background: white !important;
        }
        /* Grid 선 제거 */
        .fc-theme-standard td, 
        .fc-theme-standard th {
          border: none !important;
        }
        
        .fc-theme-standard .fc-scrollgrid {
          border: none !important;
        }
        
        .fc-daygrid-day {
          border: none !important;
          cursor: pointer !important;
        }
        
        .fc-daygrid-day:hover {
          background-color: #f8fafc !important;
        }
        
        .fc-daygrid-day-events {
          display: none !important;
        }
        
        /* 헤더 스타일링 */
        .fc-toolbar {
          margin-bottom: 1rem !important;
        }
        
        .fc-toolbar-title {
          font-size: 1.125rem !important;
          font-weight: 600 !important;
          color: #374151 !important;
        }
        
        .fc-button {
          background: #f3f4f6 !important;
          border: 1px solid #d1d5db !important;
          color: #374151 !important;
          border-radius: 0.375rem !important;
          padding: 0.375rem 0.75rem !important;
          font-size: 0.875rem !important;
          font-weight: 500 !important;
        }
        
        .fc-button:hover {
          background: #e5e7eb !important;
        }
        
        .fc-button:focus {
          box-shadow: 0 0 0 2px #3b82f6 !important;
        }
        
        .fc-button:disabled {
          opacity: 0.5 !important;
          cursor: not-allowed !important;
        }
        
        /* 날짜 셀 스타일 */
        .fc-daygrid-day {
          background: white !important;
          min-height: 120px !important;
        }
        
        .fc-daygrid-day-number {
          color: #374151 !important;
          font-weight: 500 !important;
          padding: 0.5rem !important;
          text-align: left !important;
          justify-content: flex-start !important;
        }
        
        .fc-daygrid-day-top {
          flex-direction: row !important;
        }
        
        /* 오늘 날짜 배경색 */
        .fc-day-today {
          background-color: #eff6ff !important;
        }
        
        /* 요일 헤더 스타일 */
        .fc-col-header-cell {
          background: #f9fafb !important;
          color: #6b7280 !important;
          font-weight: 600 !important;
          text-align: center !important;
          padding: 0.75rem 0 !important;
        }
        
        /* 다른 달 날짜 스타일 */
        .fc-day-other .fc-daygrid-day-number {
          color: #9ca3af !important;
        }
        
        .fc-toolbar-chunk {
          display: flex !important;
          align-items: center !important;
        }
      `}</style>

      <div>
        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: "",
            center: "",
            right: "today prev title next",
          }}
          titleFormat={{ month: "long" }}
          dayMaxEventRows={false}
          dateClick={handleDateClick}
          locale="ko"
          dayCellContent={(arg) => {
            // 타임존 문제 해결: 로컬 날짜를 직접 사용
            const dateStr = getLocalDateString(arg.date);
            const displayDay = arg.date.getDate();
            const counts = countsMap[dateStr]
              ? getFilteredCounts(countsMap[dateStr])
              : ZERO_COUNTS;

            return (
              <div className="m-4">
                <div>{displayDay}</div>
                <Legend
                  items={[
                    {
                      key: "waiting",
                      label: `예약대기 ${counts.waiting}건`,
                      colorClass: "bg-neutral-300",
                    },
                    {
                      key: "confirmed",
                      label: `예약확정 ${counts.confirmed}건`,
                      colorClass: "bg-primary",
                    },
                    {
                      key: "cancelled",
                      label: `예약취소 ${counts.cancelled}건`,
                      colorClass: "bg-danger-500",
                    },
                    {
                      key: "isUse",
                      label: `이용중 ${counts.isUse}건`,
                      colorClass: "bg-success-500",
                    },
                    {
                      key: "completed",
                      label: `이용완료 ${counts.completed}건`,
                      colorClass: "bg-success-700",
                    },
                  ].filter((item) => {
                    // enum 값과 매칭되는 아이템만 필터링
                    const matchingStatus = selectedStatuses.find((status) => {
                      const countKey = mapStatusToCountKey(status);
                      return countKey === item.key;
                    });
                    return !!matchingStatus;
                  })}
                  direction="vertical"
                  indicatorSize="sm"
                  gap="none"
                />
              </div>
            );
          }}
        />
      </div>
    </div>
  );
};

export default ScheduleMonthCalendar;
