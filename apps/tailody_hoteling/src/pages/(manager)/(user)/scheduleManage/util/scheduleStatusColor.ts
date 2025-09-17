import { SCHEDULE_STATUS_ENUM } from "@/pages/(manager)/(user)/scheduleManage/types.ts";

export const ScheduleStatusColor = (status: SCHEDULE_STATUS_ENUM) => {
  switch (status) {
    case SCHEDULE_STATUS_ENUM.WAITING:
      return "bg-neutral-400";
    case SCHEDULE_STATUS_ENUM.ISUED:
      return "bg-success-500";
    case SCHEDULE_STATUS_ENUM.COMPLETED:
      return "bg-success-700";
    case SCHEDULE_STATUS_ENUM.CANCELED:
      return "bg-danger-500";
    case SCHEDULE_STATUS_ENUM.CONFIRMED:
      return "bg-primary";
  }
};
