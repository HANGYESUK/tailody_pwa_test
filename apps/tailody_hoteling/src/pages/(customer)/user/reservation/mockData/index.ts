import { Branch, House, Pet } from "@/pages/(customer)/user/reservation/@types";

export const mockPets: Pet[] = [
  {
    id: "1",
    name: "김식빵",
    species: "dog",
    breed: "웰시코기",
    age: 2,
    sex: "M",
    weight: 14,
    avatarUrl:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=100&h=100&fit=crop&crop=face",
  },
  {
    id: "2",
    name: "통통이",
    species: "dog",
    breed: "말티즈",
    age: 3,
    sex: "F",
    weight: 12,
    avatarUrl:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?w=100&h=100&fit=crop&crop=face",
  },
];

export const mockBranches: Branch[] = [
  {
    id: "1",
    name: "대한동물 강남점",
    address: "서울특별시 강남구 테헤란로 123",
    distance: "0.5km",
    serviceType: "24시간 응급서비스",
    operatingHours: "09:00 - 18:00",
    phone: "02-123-4567",
    rating: 4.8,
  },
  {
    id: "2",
    name: "대한동물 압구정점",
    address: "서울특별시 강남구 압구정로 156",
    distance: "1.4km",
    serviceType: "24시간 응급서비스",
    operatingHours: "09:00 - 18:00",
    phone: "02-234-5678",
    rating: 4.7,
  },
  {
    id: "3",
    name: "대한동물 역삼점",
    address: "서울특별시 강남구 강남대로 189",
    distance: "3.5km",
    serviceType: "24시간 응급서비스",
    operatingHours: "09:00 - 18:00",
    phone: "02-345-6789",
    rating: 4.9,
  },
];

export const mockHouses: House[] = [
  {
    id: "1",
    name: "뮤트 스웨어 소형",
    type: "MUTE",
    size: "소형",
    maxWeight: "10 kg이하",
    description: "소형견을 위한 조용하고 편안한 공간입니다.",
    features: [
      "스마트 온도 조절",
      "노이즈 캔슬링",
      "라이브 스트리밍",
      "쾌적한 환경",
    ],
  },
  {
    id: "2",
    name: "뮤트 스웨어 중형",
    type: "MUTE",
    size: "중형",
    maxWeight: "18 kg이하",
    description: "중형견을 위한 넓고 쾌적한 공간입니다.",
    features: [
      "스마트 온도 조절",
      "노이즈 캔슬링",
      "라이브 스트리밍",
      "쾌적한 환경",
    ],
  },
  {
    id: "3",
    name: "뮤트 스웨어 대형",
    type: "MUTE",
    size: "대형",
    maxWeight: "24 kg이하",
    description: "대형견을 위한 여유로운 공간입니다.",
    features: [
      "스마트 온도 조절",
      "노이즈 캔슬링",
      "라이브 스트리밍",
      "쾌적한 환경",
    ],
  },
  {
    id: "4",
    name: "뮤트 프리미엄 소형",
    type: "PREMIUM",
    size: "소형",
    maxWeight: "8 kg이하",
    description: "프리미엄 서비스가 포함된 소형견 전용 룸입니다.",
    features: [
      "스마트 온도 조절",
      "노이즈 캔슬링",
      "라이브 스트리밍",
      "쾌적한 환경",
    ],
  },
  {
    id: "5",
    name: "뮤트 프리미엄 대형",
    type: "PREMIUM",
    size: "대형",
    maxWeight: "24 kg이하",
    description: "프리미엄 서비스가 포함된 대형견 전용 룸입니다.",
    features: [
      "스마트 온도 조절",
      "노이즈 캔슬링",
      "라이브 스트리밍",
      "쾌적한 환경",
    ],
  },
];

export const timeOptions = [
  { value: "09:00", label: "09:00" },
  { value: "10:00", label: "10:00" },
  { value: "11:00", label: "11:00" },
  { value: "12:00", label: "12:00" },
  { value: "13:00", label: "13:00" },
  { value: "14:00", label: "14:00" },
  { value: "15:00", label: "15:00" },
  { value: "16:00", label: "16:00" },
  { value: "17:00", label: "17:00" },
  { value: "18:00", label: "18:00" },
  { value: "19:00", label: "19:00" },
  { value: "20:00", label: "20:00" },
  { value: "21:00", label: "21:00" },
  { value: "22:00", label: "22:00" },
  { value: "23:00", label: "23:00" },
];
