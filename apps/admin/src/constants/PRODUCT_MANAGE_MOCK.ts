// 제품 관리 데이터 타입 정의
import users from "@/constants/USER_MANAGE_MOCK.ts";

export type ProductManageDataType = {
  id: number;
  info: {
    displayName: string;
    image: string;
  };
  productId: string;
  size: string;
  createAt: string;
  activeState: boolean;
};

const products: ProductManageDataType[] = [
  {
    id: 1,
    info: {
      displayName: "스마트 온도조절기 프로",
      image: "/placeholder/smart-thermostat.jpg",
    },
    productId: "ST-PRO-001",
    size: "중형",
    createAt: "2022-03-15",
    activeState: true,
  },
  {
    id: 2,
    info: {
      displayName: "스마트 조명 시스템",
      image: "/placeholder/smart-lighting.jpg",
    },
    productId: "SL-SYS-002",
    size: "소형",
    createAt: "2022-05-22",
    activeState: true,
  },
  {
    id: 3,
    info: {
      displayName: "스마트 보안 카메라",
      image: "/placeholder/security-camera.jpg",
    },
    productId: "SC-CAM-003",
    size: "소형",
    createAt: "2022-01-10",
    activeState: false,
  },
  {
    id: 4,
    info: {
      displayName: "스마트 도어락",
      image: "/placeholder/smart-doorlock.jpg",
    },
    productId: "SD-LOCK-004",
    size: "소형",
    createAt: "2022-07-05",
    activeState: true,
  },
  {
    id: 5,
    info: {
      displayName: "스마트 에어컨",
      image: "/placeholder/smart-aircon.jpg",
    },
    productId: "SA-AIR-005",
    size: "대형",
    createAt: "2022-02-18",
    activeState: true,
  },
  {
    id: 6,
    info: {
      displayName: "스마트 공기청정기",
      image: "/placeholder/air-purifier.jpg",
    },
    productId: "AP-PUR-006",
    size: "중형",
    createAt: "2022-06-30",
    activeState: true,
  },
  {
    id: 7,
    info: {
      displayName: "스마트 와인 냉장고",
      image: "/placeholder/wine-fridge.jpg",
    },
    productId: "WF-COOL-007",
    size: "대형",
    createAt: "2022-04-12",
    activeState: false,
  },
  {
    id: 8,
    info: {
      displayName: "스마트 로봇 청소기",
      image: "/placeholder/robot-vacuum.jpg",
    },
    productId: "RV-CLEAN-008",
    size: "소형",
    createAt: "2022-08-20",
    activeState: true,
  },
  {
    id: 9,
    info: {
      displayName: "스마트 정수기",
      image: "/placeholder/water-purifier.jpg",
    },
    productId: "WP-PUR-009",
    size: "중형",
    createAt: "2022-05-05",
    activeState: true,
  },
  {
    id: 10,
    info: {
      displayName: "스마트 정원 관리 시스템",
      image: "/placeholder/garden-system.jpg",
    },
    productId: "GS-GART-010",
    size: "대형",
    createAt: "2022-09-15",
    activeState: true,
  },
  {
    id: 11,
    info: {
      displayName: "스마트 커피 메이커",
      image: "/placeholder/coffee-maker.jpg",
    },
    productId: "CM-BREW-011",
    size: "소형",
    createAt: "2022-01-25",
    activeState: false,
  },
  {
    id: 12,
    info: {
      displayName: "스마트 세탁기",
      image: "/placeholder/smart-washer.jpg",
    },
    productId: "SW-WASH-012",
    size: "대형",
    createAt: "2022-06-10",
    activeState: true,
  },
  {
    id: 13,
    info: {
      displayName: "스마트 오븐",
      image: "/placeholder/smart-oven.jpg",
    },
    productId: "SO-COOK-013",
    size: "중형",
    createAt: "2022-03-01",
    activeState: true,
  },
  {
    id: 14,
    info: {
      displayName: "스마트 스피커",
      image: "/placeholder/smart-speaker.jpg",
    },
    productId: "SS-SOUND-014",
    size: "소형",
    createAt: "2022-04-28",
    activeState: true,
  },
  {
    id: 15,
    info: {
      displayName: "스마트 창문",
      image: "/placeholder/smart-window.jpg",
    },
    productId: "SW-WIND-015",
    size: "대형",
    createAt: "2022-07-20",
    activeState: false,
  },
  {
    id: 16,
    info: {
      displayName: "스마트 자동 블라인드",
      image: "/placeholder/smart-blinds.jpg",
    },
    productId: "SB-BLIND-016",
    size: "중형",
    createAt: "2022-02-05",
    activeState: true,
  },
  {
    id: 17,
    info: {
      displayName: "스마트 환기 시스템",
      image: "/placeholder/ventilation-system.jpg",
    },
    productId: "VS-VENT-017",
    size: "대형",
    createAt: "2022-05-17",
    activeState: true,
  },
  {
    id: 18,
    info: {
      displayName: "스마트 에너지 모니터",
      image: "/placeholder/energy-monitor.jpg",
    },
    productId: "EM-POWER-018",
    size: "소형",
    createAt: "2022-08-05",
    activeState: true,
  },
  {
    id: 19,
    info: {
      displayName: "스마트 비데",
      image: "/placeholder/smart-bidet.jpg",
    },
    productId: "SB-WASH-019",
    size: "중형",
    createAt: "2022-01-15",
    activeState: false,
  },
  {
    id: 20,
    info: {
      displayName: "스마트 냉장고",
      image: "/placeholder/smart-fridge.jpg",
    },
    productId: "SF-COOL-020",
    size: "대형",
    createAt: "2022-06-25",
    activeState: true,
  },
  {
    id: 21,
    info: {
      displayName: "스마트 가습기",
      image: "/placeholder/smart-humidifier.jpg",
    },
    productId: "SH-HUM-021",
    size: "소형",
    createAt: "2022-03-10",
    activeState: true,
  },
  {
    id: 22,
    info: {
      displayName: "스마트 제습기",
      image: "/placeholder/dehumidifier.jpg",
    },
    productId: "SD-DRY-022",
    size: "중형",
    createAt: "2022-07-12",
    activeState: true,
  },
  {
    id: 23,
    info: {
      displayName: "스마트 알람 시계",
      image: "/placeholder/smart-alarm.jpg",
    },
    productId: "SA-CLOCK-023",
    size: "소형",
    createAt: "2022-04-05",
    activeState: false,
  },
  {
    id: 24,
    info: {
      displayName: "스마트 차고 도어",
      image: "/placeholder/garage-door.jpg",
    },
    productId: "GD-DOOR-024",
    size: "대형",
    createAt: "2022-05-30",
    activeState: true,
  },
  {
    id: 25,
    info: {
      displayName: "스마트 수영장 관리 시스템",
      image: "/placeholder/pool-system.jpg",
    },
    productId: "PS-POOL-025",
    size: "대형",
    createAt: "2022-09-01",
    activeState: true,
  },
  {
    id: 26,
    info: {
      displayName: "스마트 전기 히터",
      image: "/placeholder/smart-heater.jpg",
    },
    productId: "SH-HEAT-026",
    size: "중형",
    createAt: "2022-02-20",
    activeState: true,
  },
  {
    id: 27,
    info: {
      displayName: "스마트 미러",
      image: "/placeholder/smart-mirror.jpg",
    },
    productId: "SM-MIRR-027",
    size: "중형",
    createAt: "2022-06-15",
    activeState: true,
  },
  {
    id: 28,
    info: {
      displayName: "스마트 TV",
      image: "/placeholder/smart-tv.jpg",
    },
    productId: "ST-VIEW-028",
    size: "대형",
    createAt: "2022-01-05",
    activeState: false,
  },
  {
    id: 29,
    info: {
      displayName: "스마트 주방 후드",
      image: "/placeholder/kitchen-hood.jpg",
    },
    productId: "KH-VENT-029",
    size: "중형",
    createAt: "2022-08-10",
    activeState: true,
  },
  {
    id: 30,
    info: {
      displayName: "스마트 발 마사지기",
      image: "/placeholder/foot-massager.jpg",
    },
    productId: "FM-MASS-030",
    size: "소형",
    createAt: "2022-04-15",
    activeState: true,
  },
  {
    id: 31,
    info: {
      displayName: "스마트 전동 커튼",
      image: "/placeholder/smart-curtain.jpg",
    },
    productId: "SC-MOVE-031",
    size: "대형",
    createAt: "2022-05-10",
    activeState: true,
  },
  {
    id: 32,
    info: {
      displayName: "스마트 제초 로봇",
      image: "/placeholder/weed-robot.jpg",
    },
    productId: "WR-GARD-032",
    size: "중형",
    createAt: "2022-07-05",
    activeState: true,
  },
  {
    id: 33,
    info: {
      displayName: "스마트 주차 시스템",
      image: "/placeholder/parking-system.jpg",
    },
    productId: "PS-PARK-033",
    size: "대형",
    createAt: "2022-03-25",
    activeState: false,
  },
  {
    id: 34,
    info: {
      displayName: "스마트 정전기 제거기",
      image: "/placeholder/static-remover.jpg",
    },
    productId: "SR-ELEC-034",
    size: "소형",
    createAt: "2022-06-01",
    activeState: true,
  },
  {
    id: 35,
    info: {
      displayName: "스마트 수경재배 시스템",
      image: "/placeholder/hydroponic-system.jpg",
    },
    productId: "HS-GROW-035",
    size: "중형",
    createAt: "2022-08-15",
    activeState: true,
  },
  {
    id: 36,
    info: {
      displayName: "스마트 반려동물 급식기",
      image: "/placeholder/pet-feeder.jpg",
    },
    productId: "PF-FEED-036",
    size: "소형",
    createAt: "2022-01-30",
    activeState: true,
  },
  {
    id: 37,
    info: {
      displayName: "스마트 창고 관리 시스템",
      image: "/placeholder/warehouse-system.jpg",
    },
    productId: "WS-STOR-037",
    size: "대형",
    createAt: "2022-04-20",
    activeState: false,
  },
  {
    id: 38,
    info: {
      displayName: "스마트 소독 로봇",
      image: "/placeholder/disinfection-robot.jpg",
    },
    productId: "DR-SANI-038",
    size: "중형",
    createAt: "2022-09-10",
    activeState: true,
  },
  {
    id: 39,
    info: {
      displayName: "스마트 산소 발생기",
      image: "/placeholder/oxygen-generator.jpg",
    },
    productId: "OG-GENS-039",
    size: "소형",
    createAt: "2022-02-10",
    activeState: true,
  },
  {
    id: 40,
    info: {
      displayName: "스마트 배수 시스템",
      image: "/placeholder/drainage-system.jpg",
    },
    productId: "DS-FLOW-040",
    size: "대형",
    createAt: "2022-05-20",
    activeState: true,
  },
  {
    id: 41,
    info: {
      displayName: "스마트 승강기",
      image: "/placeholder/smart-elevator.jpg",
    },
    productId: "SE-LIFT-041",
    size: "대형",
    createAt: "2022-03-05",
    activeState: false,
  },
  {
    id: 42,
    info: {
      displayName: "스마트 태양광 패널",
      image: "/placeholder/solar-panel.jpg",
    },
    productId: "SP-SOLAR-042",
    size: "대형",
    createAt: "2022-08-25",
    activeState: true,
  },
];

export default products;
