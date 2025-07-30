// 현재 날짜 기준으로 나이를 계산하는 함수
export const calculateAge = (birthDateString: string): number => {
  try {
    const utcString = birthDateString.endsWith("Z")
      ? birthDateString
      : birthDateString + "Z";

    const birthDate = new Date(utcString);
    const today = new Date(); // 현재 시간 (로컬 시간)

    // UTC 기준으로 현재 시간 계산
    const todayUTC = new Date(
      today.getTime() + today.getTimezoneOffset() * 60000,
    );

    // 연도 차이 계산
    let age = todayUTC.getUTCFullYear() - birthDate.getUTCFullYear();

    // 생일이 지났는지 확인
    const monthDiff = todayUTC.getUTCMonth() - birthDate.getUTCMonth();
    const dayDiff = todayUTC.getUTCDate() - birthDate.getUTCDate();

    // 아직 생일이 지나지 않았으면 나이에서 1을 빼기
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    // 음수 나이는 0으로 처리 (미래 날짜인 경우)
    return Math.max(0, age);
  } catch (error) {
    console.error("Age calculation error:", error);
    return 0;
  }
};
