enum ACTIVE_ENUM {
  ALL = "all",
  USAGE = "usage",
  NOT_USAGE = "notUsage",
}

enum STATUS_ENUM {
  WALK = "walk", // 산책
  TRAINING = "training", // 훈련
  FEEDING = "feeding", // 간식급여
  REST = "rest", // 휴식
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

interface UserInfo {
  name: string;
  birthDate: string;
  phoneNumber: string;
}

interface UsageHistory {
  id: string;
  petName: string;
  serviceName: string;
  serviceType: string;
  status: "이용완료" | "예약중" | "취소됨";
  checkInTime: string;
  checkOutTime: string;
  date: string;
  groomingService?: string;
  requests?: string;
  items?: string;
}

export { ACTIVE_ENUM, STATUS_ENUM };

export type { Pet, UserInfo, UsageHistory };
