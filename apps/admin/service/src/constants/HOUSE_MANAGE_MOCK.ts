// 주택 관리 데이터 타입 정의
export type HouseManageDataType = {
  id: number;
  serialNum: number;
  nodeId: string;
  productModel: string;
  ownerInfo: {
    name: string;
    role: string;
  };
  activeState: boolean;
  sensorState: boolean;
};

const houses: HouseManageDataType[] = Array.from({ length: 50 }, (_, index) => {
  const names = [
    "홍길동",
    "김철수",
    "이영희",
    "박민수",
    "정지원",
    "강현우",
    "조민재",
    "윤서연",
    "임현준",
    "한지민",
    "오승현",
    "서지훈",
    "최다은",
    "신동현",
    "이수진",
    "박준호",
    "김지은",
    "황민석",
    "장수빈",
    "최재원",
    "강민지",
    "이태민",
    "박소율",
    "김도윤",
    "정서연",
    "이준영",
    "박지민",
    "최수아",
    "이하준",
    "윤민서",
    "강현준",
    "서예진",
    "임재현",
    "장민혁",
    "김소희",
    "이도현",
    "최예준",
    "박지우",
    "황서진",
    "정우진",
    "김태현",
    "이유진",
    "박성민",
    "최지원",
    "강동현",
    "서민준",
    "임수연",
    "한준서",
    "이예린",
    "장민준",
  ];

  const roles = ["주택주", "임대인"];
  const models = [
    "스마트홈 A100",
    "스마트홈 B200",
    "스마트홈 C300",
    "스마트홸 D400",
    "스마트홈 E500",
    "스마트홈 F600",
    "스마트홈 G700",
    "스마트홈 H800",
    "스마트홈 I900",
    "스마트홈 J1000",
  ];

  return {
    id: index + 1,
    serialNum: index + 1,
    nodeId: `HOUSE-${String(index + 1).padStart(3, "0")}`,
    productModel: models[index % models.length],
    ownerInfo: {
      name: names[index],
      role: roles[index % roles.length],
    },
    activeState: Math.random() > 0.4,
    sensorState: Math.random() > 0.3,
  };
});

export default houses;
