import { ACTIVE_ENUM } from "@/pages/(manager)/(user)/petManage/type";

export const activeDisplay = (active: ACTIVE_ENUM) => {
  switch (active) {
    case ACTIVE_ENUM.USAGE:
      return "이용중";
    case ACTIVE_ENUM.NOT_USAGE:
      return "이용안함";
  }
};
