// ISO 스트링 형태의 데이터를 Date 타입으로 변환하는 함수
const convertStringToDate = (isoString: string): string => {
  try {
    const utcString = isoString.endsWith("Z") ? isoString : isoString + "Z";
    const date = new Date(utcString);

    if (isNaN(date.getTime())) {
      throw new Error("Invalid date string");
    }

    const kstDate = new Date(date.getTime() + 9 * 60 * 60 * 1000);

    const year = kstDate.getUTCFullYear();
    const month = String(kstDate.getUTCMonth() + 1).padStart(2, "0");
    const day = String(kstDate.getUTCDate()).padStart(2, "0");
    const hours = String(kstDate.getUTCHours()).padStart(2, "0");
    const minutes = String(kstDate.getUTCMinutes()).padStart(2, "0");

    return `${year}-${month}-${day} ${hours}:${minutes}`;
  } catch (error) {
    console.error("Date formatting error:", error);
    return "Invalid Date";
  }
};

export default convertStringToDate;
