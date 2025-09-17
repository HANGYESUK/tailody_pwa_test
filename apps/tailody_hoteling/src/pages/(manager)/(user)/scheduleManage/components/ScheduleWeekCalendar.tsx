// src/components/ScheduleWeekCalendar.tsx (revert 에러 수정된 코드)
import React, { useCallback, useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin, { DateClickArg } from "@fullcalendar/interaction";
import {
  SCHEDULE_STATUS_ENUM,
  ScheduleData,
  ScheduleEvent,
  STATUS_COLORS,
  STATUS_LABELS,
} from "@/pages/(manager)/(user)/scheduleManage/types.ts";
import { SAMPLE_SCHEDULE_DATA } from "@/pages/(manager)/(user)/scheduleManage/mockData";

interface ScheduleWeekCalendarProps {
  selectedDate?: Date | null;
  selectedStatuses: SCHEDULE_STATUS_ENUM[];
  onViewChange: (viewType: string) => void;
  onClickItem: (item: ScheduleData) => void;
}

const ScheduleWeekCalendar: React.FC<ScheduleWeekCalendarProps> = ({
  selectedDate,
  selectedStatuses,
  onViewChange,
  onClickItem,
}) => {
  const [scheduleData, setScheduleData] = useState<ScheduleEvent[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<ScheduleEvent[]>([]);

  // 초기 데이터 로딩
  useEffect(() => {
    setScheduleData(SAMPLE_SCHEDULE_DATA);
  }, []);

  // 상태 필터링
  useEffect(() => {
    const filtered = scheduleData.filter((event) =>
      selectedStatuses.includes(event.status),
    );
    setFilteredEvents(filtered);
  }, [scheduleData, selectedStatuses]);

  // FullCalendar 이벤트 포맷으로 변환
  const calendarEvents = filteredEvents.map((event) => ({
    id: event.id,
    title: `${event.petName} (${event.ownerName})`,
    start: event.start,
    end: event.end,
    backgroundColor: STATUS_COLORS[event.status],
    borderColor: STATUS_COLORS[event.status],
    textColor: "#ffffff",
    extendedProps: {
      status: event.status,
      petName: event.petName,
      ownerName: event.ownerName,
      phone: event.phone,
      note: event.note,
      active: event.active,
      originalStart: event.start, // 원래 시작 시간 저장
      originalEnd: event.end, // 원래 종료 시간 저장
    },
  }));

  // 이벤트 클릭 핸들러
  const handleEventClick = useCallback((clickInfo: any) => {
    const event = clickInfo.event;
    const props = event.extendedProps;

    // 타입 안전성을 위한 검사 추가
    const statusLabel =
      STATUS_LABELS[props.status as SCHEDULE_STATUS_ENUM] || "알 수 없음";

    onClickItem({
      customerName: props.ownerName,
      customerPhone: props.phone,
      status: props.status as SCHEDULE_STATUS_ENUM,
      petId: props.petId,
      startDate: event.start,
      endDate: event.end,
      startTime: {
        hour: event.start?.getHours(),
        minute: event.start?.getMinutes(),
      },
      endTime: { hour: event.end?.getHours(), minute: event.end?.getMinutes() },
      totalHours: 30,
      requirements: "",
      storedItems: "",
    });
  }, []);

  // 빈 시간대 클릭 핸들러
  const handleDateClick = useCallback((arg: DateClickArg) => {
    const confirm = window.confirm(
      `${arg.dateStr}에 새 일정을 추가하시겠습니까?`,
    );
    if (confirm) {
      console.log("새 일정 추가:", arg.dateStr);
    }
  }, []);

  // 드래그앤드랍 핸들러 - any 타입 사용하여 revert 메서드 접근
  const handleEventDrop = useCallback((dropInfo: any) => {
    const event = dropInfo.event;
    const props = event.extendedProps;

    const confirmed = window.confirm(
      `${props.petName}(${props.ownerName})의 일정을 ${event.start?.toLocaleString()}로 변경하시겠습니까?`,
    );

    if (confirmed) {
      // 실제 데이터 업데이트
      setScheduleData((prevData) =>
        prevData.map((item) =>
          item.id === event.id
            ? {
                ...item,
                start: event.start?.toISOString() || item.start,
                end: event.end?.toISOString() || item.end,
              }
            : item,
        ),
      );

      alert(`일정이 ${event.start?.toLocaleString()}로 변경되었습니다.`);
    } else {
      // 변경을 취소하고 원래 위치로 되돌리기
      if (dropInfo.revert) {
        dropInfo.revert();
      } else {
        // revert 메서드가 없는 경우 수동으로 원래 위치로 복원
        event.setStart(props.originalStart);
        event.setEnd(props.originalEnd);
      }
    }
  }, []);

  return (
    <div className="w-full">
      {/* 스타일 */}
      <style>{`
        /* 전체 컨테이너 */
        .fc {
          font-family: inherit;
        }
        
        /* 시간 라벨 스타일 */
        .fc-timegrid-slot-label {
          font-size: 13px !important;
          color: #6b7280 !important;
          font-weight: 500 !important;
          vertical-align: middle !important;
        }
        
        /* 시간 축 컬럼 너비 */
        .fc-timegrid-axis {
          width: 60px !important;
        }
        
        /* 이벤트 스타일 */
        .fc-event {
          border-radius: 6px !important;
          font-size: 12px !important;
          padding: 4px 6px !important;
          cursor: move !important;
          transition: all 0.2s !important;
          border: none !important;
          font-weight: 500 !important;
        }
        
        .fc-event:hover {
          transform: translateY(-1px) !important;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15) !important;
        }
        
        .fc-event-dragging {
          opacity: 0.8 !important;
          transform: scale(1.05) !important;
        }
        
        .fc-event-title {
          font-weight: 600 !important;
        }
        
        /* 헤더 스타일 */
        .fc-toolbar {
          margin-bottom: 1.5rem !important;
          padding: 0 !important;
        }
        
        .fc-toolbar-title {
          font-size: 1.25rem !important;
          font-weight: 700 !important;
          color: #1f2937 !important;
        }
        
        .fc-button {
          background: #f8fafc !important;
          border: 1px solid #e2e8f0 !important;
          color: #475569 !important;
          border-radius: 8px !important;
          padding: 8px 16px !important;
          font-size: 14px !important;
          font-weight: 600 !important;
          transition: all 0.2s !important;
        }
        
        .fc-button:hover {
          background: #e2e8f0 !important;
          border-color: #cbd5e1 !important;
          transform: translateY(-1px) !important;
        }
        
        .fc-button:focus {
          box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
          outline: none !important;
        }
        
        .fc-button:active {
          transform: translateY(0) !important;
        }
        
        /* 요일 헤더 스타일 */
        .fc-col-header-cell {
          background: #f1f5f9 !important;
          color: #334155 !important;
          font-weight: 700 !important;
          text-align: center !important;
          padding: 1rem 0 !important;
          border-bottom: 2px solid #e2e8f0 !important;
        }
        
        .fc-col-header-cell-cushion {
          font-size: 14px !important;
        }
        
        /* 날짜 헤더 */
        .fc-daygrid-day-number {
          font-size: 16px !important;
          font-weight: 600 !important;
          color: #1f2937 !important;
        }
        
        /* 그리드 라인 */
        .fc-timegrid-slot {
          border-color: #f1f5f9 !important;
          height: 50px !important;
        }
        
        .fc-timegrid-slot-minor {
          border-color: #f8fafc !important;
        }
        
        .fc-timegrid-divider {
          border-color: #e2e8f0 !important;
          border-width: 2px !important;
        }
        
        /* 현재 시간 표시 */
        .fc-timegrid-now-indicator-line {
          border-color: #ef4444 !important;
          border-width: 2px !important;
        }
        
        .fc-timegrid-now-indicator-arrow {
          border-top-color: #ef4444 !important;
          border-bottom-color: #ef4444 !important;
        }
       
        /* 오늘 날짜 배경색 */
        .fc-day-today {
          background-color: #eff6ff !important;
        }
        
        .fc-day-today .fc-timegrid-col-frame {
          background-color: rgba(254, 243, 199, 0.3) !important;
        }
        
        /* 스크롤바 스타일 */
        .fc-scroller::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        .fc-scroller::-webkit-scrollbar-track {
          background: #f8fafc;
          border-radius: 4px;
        }
        
        .fc-scroller::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 4px;
          border: 2px solid #f8fafc;
        }
        
        .fc-scroller::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        
        /* 빈 시간대 클릭 가능 표시 */
        .fc-timegrid-slot:hover {
          background-color: rgba(59, 130, 246, 0.05) !important;
        }
        
        .fc-toolbar-chunk {
          display: flex !important;
          align-items: center !important;
          margin-top: 1rem !important;
        }
      `}</style>

      {/* 캘린더 */}
      <div className="overflow-hidden">
        <FullCalendar
          plugins={[timeGridPlugin, interactionPlugin]}
          initialView="timeGridWeek"
          headerToolbar={{
            left: "",
            center: "",
            right: "today prev title next",
          }}
          titleFormat={{
            year: "numeric",
            month: "long",
            day: "numeric",
          }}
          slotMinTime="00:00:00"
          slotMaxTime="24:00:00"
          slotDuration="01:00:00"
          slotLabelInterval="01:00:00"
          height="700px"
          events={calendarEvents}
          eventClick={handleEventClick}
          dateClick={handleDateClick}
          eventDrop={handleEventDrop}
          editable={true}
          droppable={true}
          locale="ko"
          initialDate={selectedDate || new Date()}
          nowIndicator={true}
          slotLabelFormat={{
            hour: "numeric",
            minute: "2-digit",
            hour12: false,
          }}
          dayHeaderFormat={{
            weekday: "short",
            month: "numeric",
            day: "numeric",
          }}
          viewClassNames={
            "border-2 border-gray-200 rounded-xl bg-white shadow-lg"
          }
          eventContent={(eventInfo) => {
            // 타입 안전성을 위한 상태 검사
            const status = eventInfo.event.extendedProps
              .status as SCHEDULE_STATUS_ENUM;
            const statusLabel = STATUS_LABELS[status] || "알 수 없음";

            return (
              <div
                className="p-1 h-full flex flex-col justify-center cursor-move"
                role="button"
                aria-label={`${eventInfo.event.extendedProps.petName} 일정, ${statusLabel}, 드래그하여 이동 가능`}
                title="드래그하여 일정을 이동할 수 있습니다"
              >
                <div className="font-semibold text-xs leading-tight truncate">
                  {eventInfo.event.extendedProps.petName}
                </div>
                <div className="text-xs opacity-90 truncate">
                  {eventInfo.event.extendedProps.ownerName}
                </div>
                <div className="text-xs opacity-75 mt-1">{statusLabel}</div>
              </div>
            );
          }}
        />
      </div>
    </div>
  );
};

export default ScheduleWeekCalendar;
