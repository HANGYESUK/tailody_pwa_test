// ========================================
// 타입 정의
// ========================================

enum ACTIVE_ENUM {
  ALL = "all",
  USAGE = "usage",
  NOT_USAGE = "notUsage",
}

enum ADMISSIONSTEP_ENUM {
  INITIAL = "initial",
  INPUT_FORM = "input_form",
  ADMITTED = "admitted",
}

enum STATUS_ENUM {
  WALK = "walk", // 산책
  TRAINING = "training", // 훈련
  FEEDING = "feeding", // 간식급여
  REST = "rest", // 휴식
}

interface Activity {
  id: string;
  type: "count" | "timeline";
  startTime: string;
  endTime?: string;
  duration?: string;
  note?: string;
  manager: string;
  status: "play" | "walk" | "training" | "snack";
}

type Pet = {
  id: string;
  name: string;
  species: "dog" | "cat" | "etc";
  breed?: string;
  age: number; // years
  sex: "M" | "F";
  status?: STATUS_ENUM;
  active: ACTIVE_ENUM; // 활동 상태
  lastSeen?: string; // ISO date
  note?: string;
  avatarUrl?: string;
  weight?: string;
  ownerName?: string;
  ownerPhone?: string;
  registrationDate?: string;
};

type FilterState = {
  search: string;
  species: string;
  status: string;
};

export { ACTIVE_ENUM, STATUS_ENUM, ADMISSIONSTEP_ENUM };

export type { Pet, FilterState, Activity };
