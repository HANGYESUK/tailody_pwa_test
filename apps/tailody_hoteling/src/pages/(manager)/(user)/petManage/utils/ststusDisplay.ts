import { STATUS_ENUM } from "@/pages/(manager)/(user)/petManage/type";

export const statusDisplay = (state: STATUS_ENUM) => {
  switch (state) {
    case STATUS_ENUM.WALK:
      return "산책중";
    case STATUS_ENUM.REST:
      return "휴식(호텔)";
    case STATUS_ENUM.FEEDING:
      return "간식급여";
    case STATUS_ENUM.TRAINING:
      return "훈련";
  }
};
