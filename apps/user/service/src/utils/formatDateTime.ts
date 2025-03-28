const formatDateTime = (isoDateString: string): string => {
  // ISO 문자열로부터 Date 객체 생성
  const date = new Date(isoDateString);

  // 날짜 부분 포맷팅 (YYYY-MM-DD)
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const datePart = `${year}-${month}-${day}`;

  // 시간 부분 포맷팅
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  // 오전/오후 결정
  const ampm = hours < 12 ? "오전" : "오후";

  // 12시간제로 변환
  if (hours === 0) {
    hours = 12;
  } else if (hours > 12) {
    hours = hours - 12;
  }

  // 시간 부분 조합
  const timePart = `${ampm} ${hours}:${minutes}:${seconds}`;

  // 최종 문자열 반환
  return `${datePart} ${timePart}`;
};

export default formatDateTime;
