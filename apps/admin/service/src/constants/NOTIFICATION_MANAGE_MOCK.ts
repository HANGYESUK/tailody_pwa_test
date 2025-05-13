// 알림 관리 데이터 타입 정의
export type NotificationManageDataType = {
  id: number;
  title: string;
  content: string;
  status: "noti" | "info" | "error" | "system";
  confirmPer: string;
};

// 알림 상태 파싱 함수
export const parsedAlertStatus = (alert: {
  status: NotificationManageDataType["status"];
}) => {
  switch (alert.status) {
    case "noti":
      return {
        displayName: "공지",
        status: "success",
      };
    case "info":
      return {
        displayName: "정보",
        status: "warning",
      };
    case "error":
      return {
        displayName: "긴급",
        status: "error",
      };
    case "system":
      return {
        displayName: "시스템",
        status: "success",
      };
  }
};

const notifications: NotificationManageDataType[] = [
  {
    id: 1,
    title: "시스템 업데이트 안내",
    content: "새로운 버전의 시스템 업데이트가 곧 진행될 예정입니다.",
    status: "system",
    confirmPer: "85%",
  },
  {
    id: 2,
    title: "보안 점검 결과 알림",
    content: "최근 보안 점검 결과, 모든 시스템이 정상 작동 중입니다.",
    status: "info",
    confirmPer: "92%",
  },
  {
    id: 3,
    title: "긴급 서비스 중단 알림",
    content: "기술적 문제로 인해 일시적인 서비스 중단이 예상됩니다.",
    status: "error",
    confirmPer: "45%",
  },
  {
    id: 4,
    title: "신규 기능 추가 공지",
    content: "사용자 편의를 위한 새로운 기능이 추가되었습니다.",
    status: "noti",
    confirmPer: "78%",
  },
  {
    id: 5,
    title: "서버 유지보수 예정",
    content: "오는 주말 새벽 서버 점검이 예정되어 있습니다.",
    status: "system",
    confirmPer: "65%",
  },
  {
    id: 6,
    title: "보안 업데이트 완료",
    content: "최신 보안 패치가 성공적으로 적용되었습니다.",
    status: "info",
    confirmPer: "88%",
  },
  {
    id: 7,
    title: "심각한 보안 취약점 발견",
    content: "즉시 조치가 필요한 심각한 보안 취약점이 발견되었습니다.",
    status: "error",
    confirmPer: "37%",
  },
  {
    id: 8,
    title: "새로운 서비스 출시",
    content: "고객 여러분을 위한 새로운 서비스가 출시되었습니다.",
    status: "noti",
    confirmPer: "72%",
  },
  {
    id: 9,
    title: "데이터 센터 점검 안내",
    content: "데이터 센터 정기 점검이 계획되어 있습니다.",
    status: "system",
    confirmPer: "60%",
  },
  {
    id: 10,
    title: "성능 개선 업데이트",
    content: "시스템 성능 최적화를 위한 업데이트가 완료되었습니다.",
    status: "info",
    confirmPer: "95%",
  },
  {
    id: 11,
    title: "긴급 네트워크 장애",
    content: "광범위한 네트워크 장애가 발생하여 대응 중입니다.",
    status: "error",
    confirmPer: "28%",
  },
  {
    id: 12,
    title: "새로운 약관 공지",
    content: "서비스 이용 약관이 업데이트되었습니다.",
    status: "noti",
    confirmPer: "68%",
  },
  {
    id: 13,
    title: "시스템 자원 점검",
    content: "시스템 자원 및 성능에 대한 정기 점검을 실시합니다.",
    status: "system",
    confirmPer: "75%",
  },
  {
    id: 14,
    title: "기능 개선 사항 안내",
    content: "사용자 피드백을 반영한 기능 개선이 진행되었습니다.",
    status: "info",
    confirmPer: "82%",
  },
  {
    id: 15,
    title: "심각한 시스템 오류",
    content: "주요 시스템에 심각한 오류가 발생하여 복구 작업 중입니다.",
    status: "error",
    confirmPer: "22%",
  },
  {
    id: 16,
    title: "개인정보 처리방침 변경",
    content: "개인정보 처리방침이 업데이트되었습니다.",
    status: "noti",
    confirmPer: "62%",
  },
  {
    id: 17,
    title: "백업 시스템 점검",
    content: "데이터 백업 시스템에 대한 정기 점검을 실시합니다.",
    status: "system",
    confirmPer: "70%",
  },
  {
    id: 18,
    title: "신규 보안 기능 추가",
    content: "사용자 보안을 강화하는 새로운 기능이 추가되었습니다.",
    status: "info",
    confirmPer: "90%",
  },
  {
    id: 19,
    title: "긴급 데이터 유출 경고",
    content: "잠재적 데이터 유출 위험이 감지되었습니다.",
    status: "error",
    confirmPer: "35%",
  },
  {
    id: 20,
    title: "서비스 업데이트 안내",
    content: "서비스의 주요 업데이트 내용을 안내해 드립니다.",
    status: "noti",
    confirmPer: "75%",
  },
];

export default notifications;
