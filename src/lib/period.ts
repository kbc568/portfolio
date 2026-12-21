type Period = { start: string; end: string };

const FIRST_YEAR = 2021;
export const YEARS = [2021, 2022, 2023, 2024, 2025, 2026];

// "2026-07" → 2021년 1월을 1로 셌을 때 몇 번째 달인지
function monthNumber(yearMonth: string) {
  const [year, month] = yearMonth.split("-").map(Number);
  return (year - FIRST_YEAR) * 12 + month;
}

// 기간 → 한 달이 한 칸인 그리드의 세로줄 번호 (끝나는 달까지 채운다)
export function toGridColumn({ start, end }: Period) {
  return `${monthNumber(start)} / ${monthNumber(end) + 1}`;
}

export function formatPeriod({ start, end }: Period) {
  const from = start.replace("-", ".");
  return start === end ? from : `${from} ~ ${end.replace("-", ".")}`;
}
