// 시작날짜와 종료날짜를 기준으로 사용기간을 계산하는 함수
export const calculateDuration = (
  startIsoString: string,
  endIsoString?: string,
): string => {
  try {
    // UTC 기준임을 명시하기 위해 'Z' 추가 (없는 경우)
    const startUtcString = startIsoString.endsWith("Z")
      ? startIsoString
      : startIsoString + "Z";
    const startDate = new Date(startUtcString);

    // 종료 시간이 없으면 현재 시간을 사용
    let endDate: Date;
    if (endIsoString) {
      const endUtcString = endIsoString.endsWith("Z")
        ? endIsoString
        : endIsoString + "Z";
      endDate = new Date(endUtcString);
    } else {
      endDate = new Date();
    }

    // 유효한 날짜인지 확인
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
      throw new Error("Invalid date string");
    }

    // 시간 차이를 밀리초로 계산 (UTC 기준 데이터이므로 그대로 계산)
    const diffMs = endDate.getTime() - startDate.getTime();

    // 음수인 경우 (종료 시간이 시작 시간보다 이전)
    if (diffMs < 0) {
      return "0분";
    }

    // 밀리초를 시간과 분으로 변환
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;

    // 결과 문자열 생성
    if (hours > 0 && minutes > 0) {
      return `${hours}시간 ${minutes}분`;
    } else if (hours > 0) {
      return `${hours}시간`;
    } else if (minutes > 0) {
      return `${minutes}분`;
    } else {
      return "0분";
    }
  } catch (error) {
    console.error("Duration calculation error:", error);
    return "Invalid Duration";
  }
};
