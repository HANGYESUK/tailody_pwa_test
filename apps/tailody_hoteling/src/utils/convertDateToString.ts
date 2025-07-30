// 로컬 날짜를 UTC 문자열로 변환하는 함수
export const convertDateToString = (date: Date): string => {
  // ISO 문자열을 생성하고 'Z'가 붙은 부분을 제거
  const isoString = date.toISOString();
  // yyyy-MM-ddThh:mm:ss 형식으로 반환
  return isoString.slice(0, 19);
};
