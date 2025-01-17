// ui/src/lib/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import dayjs from "dayjs";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * 날짜를 포맷팅하고 나이를 계산하여 반환하는 함수
 * @param selectedDate - 선택된 날짜
 * @returns 포맷팅된 날짜 문자열 (예: "2023.01.01 (1년 2개월)")
 */

export const birthDateFormatter = (selectedDate: Date | undefined) => {
  if (!selectedDate) return "";

  const date = dayjs(selectedDate);
  const now = dayjs();

  // 년도와 월 차이 계산
  const years = now.diff(date, "year");
  const months = now.diff(date, "month") % 12;

  // 날짜 포맷팅
  const formattedDate = date.format("YYYY.MM.DD");

  // 1년 미만일 경우 개월수만 표시
  if (years === 0) {
    return `${formattedDate} (${months}개월)`;
  }

  // 개월수가 0일 경우 년도만 표시
  if (months === 0) {
    return `${formattedDate} (${years}년)`;
  }

  // 년도와 개월수 모두 표시
  return `${formattedDate} (${years}년 ${months}개월)`;
};

/**
 * 소수점 입력을 처리하는 함수
 * @param e - 입력 이벤트 객체
 * @param maxDecimalPlaces - 최대 소수점 자리수 (기본값: 1)
 * @returns 포맷팅된 입력값 문자열
 */
export const decimalFormatter = (
  e: React.ChangeEvent<HTMLInputElement>,
  maxDecimalPlaces = 1,
) => {
  const value = e.target.value;

  // 숫자와 소수점만 허용
  if (!/^\d*\.?\d*$/.test(value)) return "";

  // 정수부와 소수부 분리
  const [integer, decimal] = value.split(".");
  // 소수부가 있으면 maxDecimalPlaces 자리까지 자르고, 없으면 그대로 반환
  const formattedValue = decimal
    ? `${integer}.${decimal.slice(0, maxDecimalPlaces)}`
    : value;

  e.target.value = formattedValue;

  return e.target.value;
};

/**
 * 숫자만 입력을 처리하는 함수
 * @param e - 입력 이벤트 객체
 * @returns 포맷팅된 입력값 문자열
 */
export const numberFormatter = (e: React.ChangeEvent<HTMLInputElement>) => {
  const value = e.target.value;

  // 숫자만 허용
  if (!/^\d*$/.test(value)) return "";

  e.target.value = value;

  return e.target.value;
};
