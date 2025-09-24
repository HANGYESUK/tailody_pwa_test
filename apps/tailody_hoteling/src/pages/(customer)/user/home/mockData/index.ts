// Mock 데이터
import {
  ACTIVE_ENUM,
  Pet,
  STATUS_ENUM,
} from "@/pages/(customer)/user/pet-manage/@types";

const mockPets: Pet[] = [
  {
    id: "1",
    name: "동동이",
    species: "dog",
    breed: "말티푸",
    age: 3,
    sex: "F",
    status: STATUS_ENUM.REST,
    active: ACTIVE_ENUM.USAGE,
    lastSeen: "2025-09-12T09:00:00Z",
    note: "꼬리털(엉덩이), 오줌털 가져, 구강이 습관있음, 귀 털뜯는 행동있음. 술게로 밑고, 관절염, 어리 뼈 관절시기가 있어 머리가 다리 열라 라는 습니다.",
    avatarUrl: "/api/placeholder/60/60",
    weight: "12kg",
    ownerName: "김철수",
    ownerPhone: "010-1234-5678",
    registrationDate: "2025-09-12",
  },
];
