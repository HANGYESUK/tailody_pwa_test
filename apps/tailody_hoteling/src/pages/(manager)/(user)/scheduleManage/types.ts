// src/types/schedule.ts (공통 타입 정의)
export type ScheduleStatus =
  | "waiting"
  | "confirmed"
  | "cancelled"
  | "isUse"
  | "completed";

export enum SCHEDULE_STATUS_ENUM {
  WAITING = "waiting",
  CONFIRMED = "confirmed",
  CANCELED = "cancelled",
  ISUED = "isUsed",
  COMPLETED = "completed",
}

export type ScheduleEvent = {
  id: string;
  title: string;
  start: string; // ISO datetime
  end: string; // ISO datetime
  status: SCHEDULE_STATUS_ENUM;
  petName: string;
  ownerName: string;
  phone: string;
  note?: string;
  active: boolean; // 이용상태
};

export interface ScheduleData {
  customerName: string;
  customerPhone: string;
  petId: string;
  status: SCHEDULE_STATUS_ENUM;
  startDate: Date | null;
  endDate: Date | null;
  startTime: { hour: number; minute: number };
  endTime: { hour: number; minute: number };
  totalHours: number;
  requirements: string;
  storedItems: string;
}

export enum SCHEDULE_VIEW_TYPE_ENUM {
  MONTH = "MONTH",
  WEEK = "WEEK",
}

export type DayCounts = {
  waiting: number;
  confirmed: number;
  cancelled: number;
  isUse: number;
  completed: number;
};

// 상태별 메타데이터
export const STATUS_META = [
  { key: "waiting" as const, label: "예약대기", color: "#b0b0b0" },
  { key: "confirmed" as const, label: "예약확정", color: "#1f8ef1" },
  { key: "cancelled" as const, label: "예약취소", color: "#ff4d4f" },
  { key: "isUsed" as const, label: "이용중", color: "#2ecc71" },
  { key: "completed" as const, label: "이용완료", color: "#14532d" },
];

export const STATUS_COLORS: Record<SCHEDULE_STATUS_ENUM, string> = {
  waiting: "#b0b0b0",
  confirmed: "#1f8ef1",
  cancelled: "#ff4d4f",
  isUsed: "#2ecc71",
  completed: "#14532d",
};

export const STATUS_LABELS: Record<SCHEDULE_STATUS_ENUM, string> = {
  waiting: "예약대기",
  confirmed: "예약확정",
  cancelled: "예약취소",
  isUsed: "이용중",
  completed: "이용완료",
};
