// 하우스 이용내역 데이터 타입 정의

export type HouseUsageHistoryDataType = {
  id: number;
  userName: string;
  phone: string;
  checkOutAt: string;
  checkInAt: string;
  useTime: string;
  manager: string;
  note: string;
};

const houseUsageHistory: HouseUsageHistoryDataType[] = Array.from(
  { length: 100 },
  (_, index) => {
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

    const managers = [
      "관리자1",
      "관리자2",
      "관리자3",
      "관리자4",
      "관리자5",
      "김관리",
      "이관리",
      "박관리",
      "최관리",
      "정관리",
    ];

    const notes = [
      "정상 이용 완료",
      "청소 상태 양호",
      "특이사항 없음",
      "반려동물 털 청소 필요",
      "에어컨 필터 교체 완료",
      "배수구 청소 완료",
      "소음 신고 1건 접수",
      "시설 점검 완료",
      "전기 점검 완료",
      "수도 점검 완료",
      "가구 파손 신고",
      "청소용품 보충 완료",
      "냉장고 청소 완료",
      "세탁기 점검 완료",
      "화장실 청소 완료",
      "창문 청소 완료",
      "바닥 왁스 작업 완료",
      "에어프레셔 교체",
      "전구 교체 완료",
      "문고리 수리 완료",
    ];

    // 현재 날짜를 기준으로 과거 날짜 생성
    const now = new Date();
    const daysAgo = Math.floor(Math.random() * 180); // 최근 6개월 내
    const checkInDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);

    // 체크인 시간 (오전 8시 ~ 오후 6시)
    const checkInHour = Math.floor(Math.random() * 10) + 8; // 8-17시
    const checkInMinute = Math.floor(Math.random() * 60);
    checkInDate.setHours(checkInHour, checkInMinute, 0, 0);

    // 이용 시간 (1시간 ~ 48시간)
    const useHours = Math.floor(Math.random() * 48) + 1;
    const useMinutes = Math.floor(Math.random() * 60);

    // 체크아웃 시간 계산
    const checkOutDate = new Date(
      checkInDate.getTime() +
        useHours * 60 * 60 * 1000 +
        useMinutes * 60 * 1000,
    );

    // 시간 포맷팅 함수
    const formatDateTime = (date: Date): string => {
      return date.toISOString().slice(0, 19).replace("T", " ");
    };

    // 이용 시간 포맷팅
    const formatUseTime = (hours: number, minutes: number): string => {
      if (hours >= 24) {
        const days = Math.floor(hours / 24);
        const remainingHours = hours % 24;
        if (remainingHours === 0 && minutes === 0) {
          return `${days}일`;
        } else if (remainingHours === 0) {
          return `${days}일 ${minutes}분`;
        } else if (minutes === 0) {
          return `${days}일 ${remainingHours}시간`;
        } else {
          return `${days}일 ${remainingHours}시간 ${minutes}분`;
        }
      } else {
        if (minutes === 0) {
          return `${hours}시간`;
        } else {
          return `${hours}시간 ${minutes}분`;
        }
      }
    };

    // 전화번호 생성 (010-xxxx-xxxx 형식)
    const generatePhoneNumber = (): string => {
      const middle = String(Math.floor(Math.random() * 9000) + 1000);
      const last = String(Math.floor(Math.random() * 9000) + 1000);
      return `010-${middle}-${last}`;
    };

    return {
      id: index + 1,
      userName: names[index % names.length],
      phone: generatePhoneNumber(),
      checkOutAt: formatDateTime(checkOutDate),
      checkInAt: formatDateTime(checkInDate),
      useTime: formatUseTime(useHours, useMinutes),
      manager: managers[index % managers.length],
      note: notes[index % notes.length],
    };
  },
);

// 날짜 기준으로 정렬 (최신순)
houseUsageHistory.sort(
  (a, b) => new Date(b.checkInAt).getTime() - new Date(a.checkInAt).getTime(),
);

export default houseUsageHistory;
