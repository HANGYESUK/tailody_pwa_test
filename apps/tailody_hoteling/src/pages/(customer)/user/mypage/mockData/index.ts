import {
  ACTIVE_ENUM,
  Pet,
  STATUS_ENUM,
  UsageHistory,
  UserInfo,
} from "@/pages/(customer)/user/mypage/type";

export const mockUserInfo: UserInfo = {
  name: "이름",
  birthDate: "1997.09.29",
  phoneNumber: "010-74730-929",
};

export const mockPets: Pet[] = [
  {
    id: "1",
    name: "통통이",
    species: "dog",
    breed: "말티즈",
    age: 3,
    sex: "M",
    weight: "3.2kg",
    active: ACTIVE_ENUM.USAGE,
    status: STATUS_ENUM.REST,
    ownerName: "이름",
    ownerPhone: "010-74730-929",
    registrationDate: "2024.01.15",
    lastSeen: "2024.09.26T10:00:00Z",
    note: "시위적의 충동이 약호 성욕 중동이 있습니다.",
    avatarUrl: undefined,
  },
];

export const mockUsageHistory: UsageHistory[] = [
  {
    id: "1",
    petName: "대원로디 강남점",
    serviceName: "서울특별시 강남구 강남대로 156(신사동)",
    serviceType: "반려동물 이용",
    status: "이용완료",
    checkInTime: "2025.09.26. 10:00",
    checkOutTime: "2025.09.26. 14:00",
    date: "2024.09.30 ~ 2024.09.30",
    groomingService: "옴브 프리미엄 종합",
    requests:
      "산책을 다른 강아지들 떼어놓고 따로 하지 말고, 긴장감이 심한 아이라 톤을 낮춰 대화 스트 부탁드립니다.",
    items: "치킨캔 2개, 마른세이트칭크와 1개, 베리스도 1개",
  },
  {
    id: "2",
    petName: "대원로디 강남점",
    serviceName: "서울특별시 강남구 강남대로 156(신사동)",
    serviceType: "반려동물 이용",
    status: "이용완료",
    checkInTime: "2025.09.26. 10:00",
    checkOutTime: "2025.09.26. 14:00",
    date: "2024.09.30 ~ 2024.09.30",
    groomingService: "옴브 프리미엄 종합",
    requests:
      "산책을 다른 강아지들 떼어놓고 따로 하지 말고, 긴장감이 심한 아이라 톤을 낮춰 대화 스트 부탁드립니다.",
    items: "치킨캔 2개, 마른세이트칭크와 1개, 베리스도 1개",
  },
  {
    id: "3",
    petName: "대원로디 강남점",
    serviceName: "서울특별시 강남구 강남대로 156(신사동)",
    serviceType: "반려동물 이용",
    status: "이용완료",
    checkInTime: "2025.09.26. 10:00",
    checkOutTime: "2025.09.26. 14:00",
    date: "2024.09.30 ~ 2024.09.30",
    groomingService: "옴브 프리미엄 종합",
    requests:
      "산책을 다른 강아지들 떼어놓고 따로 하지 말고, 긴장감이 심한 아이라 톤을 낮춰 대화 스트 부탁드립니다.",
    items: "치킨캔 2개, 마른세이트칭크와 1개, 베리스도 1개",
  },
];
