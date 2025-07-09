export interface AlertData {
  id: number;
  message: string;
  currentStatus: AlertStatus;
  isRead: boolean;
  stages: AlertStageDetail[];
}

export interface AlertItemProps {
  alert: AlertData;
  isExpanded: boolean;
  onToggle: () => void;
}

export type AlertStatus = "발생" | "조치" | "완료";

export interface AlertStageDetail {
  status: AlertStatus;
  time: string;
  description: string;
  completed: boolean;
}
