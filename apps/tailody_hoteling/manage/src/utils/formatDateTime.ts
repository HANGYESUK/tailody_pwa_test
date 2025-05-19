const formatDateTime = (isoDateString: string): string => {
  // 입력된 ISO 날짜 문자열로부터 Date 객체 생성
  const date = new Date(isoDateString);

  // 날짜 구성 요소 추출 (로컬 시간 기준)
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  // 시간 구성 요소 추출 (로컬 시간 기준)
  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds()).padStart(2, "0");

  // KST로 변환 (UTC+9, 원래 시간에 +9시간)
  hours = (hours + 9) % 24;

  // 오전/오후 구분
  const ampm = hours < 12 ? "오전" : "오후";

  // 12시간제로 변환
  const displayHours = hours % 12 || 12; // 0시는 12시로 표시

  // 최종 형식으로 조합
  return `${year}-${month}-${day} ${ampm} ${displayHours}시 ${minutes}분 ${seconds}초`;
};

export default formatDateTime;
