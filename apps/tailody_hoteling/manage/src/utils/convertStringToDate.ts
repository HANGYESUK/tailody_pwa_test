export const convertStringToDate = (dateString: string): Date => {
  try {
    // 문자열을 Date 객체로 변환
    const date = new Date(dateString);

    // 유효한 날짜인지 확인
    if (isNaN(date.getTime())) {
      throw new Error("Invalid date format");
    }

    return date;
  } catch (error) {
    console.error("Error converting date:", error);
    // 오류 발생 시 현재 시간을 기준으로 Date 객체 반환
    return new Date();
  }
};
