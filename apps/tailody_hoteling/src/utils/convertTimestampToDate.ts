type FormatType = "date" | "datetime";

// Unix timestamp를 날짜 및 시간 형식으로 변환하는 함수
const convertTimestampToDate = (
  timestamp: number,
  format: FormatType = "datetime",
) => {
  const date = new Date(timestamp * 1000); // 초를 밀리초로 변환

  if (format === "date") {
    const result = `${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")}`;
    // MM-DD 형식 (예: 03-10)
    return `${result}`;
  } else {
    // MM-DD HH:mm 형식 (예: 03-10 16:09)
    return `${(date.getMonth() + 1).toString().padStart(2, "0")}-${date.getDate().toString().padStart(2, "0")} ${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;
  }
};

export default convertTimestampToDate;
