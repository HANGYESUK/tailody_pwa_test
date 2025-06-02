import { BREED_ENUM, GENDER_ENUM } from "@api/@types/pet";

export enum USER_STATUS_ENUM {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  DELETED = "DELETED",
}

export enum USER_ROLE_ENUM {
  USER = "USER",
  ADMIN = "ADMIN",
  SUPER_ADMIN = "SUPER_ADMIN",
}

export type UsageInfo = {
  id: string;
  checkInTime: string;
  checkOutTime: string;
  userInfo: UserInfo;
  pet: PetInfo;
};

export type PetInfo = {
  id: string;
  name: string;
  birthDate: string;
  weight: number;
  gender: GENDER_ENUM;
  breed: {
    id: number;
    type: BREED_ENUM;
    code: string;
    name: string;
    description: string;
  };
  profileImageUrl: string;
  desexualized: boolean;
};

export type UserInfo = {
  id: string;
  email: string;
  phoneNumber: string;
  name: string;
  profileImageUrl: string;
  loginType: string;
  locale: string;
  status: USER_STATUS_ENUM;
  role: USER_ROLE_ENUM;
};
