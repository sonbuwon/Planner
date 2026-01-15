export interface WeekInfo {
  weekNumber: number;
  startDate: Date;
  endDate: Date;
  dateRange: string;
}

export function getMonthWeeks(year: number, month: number): WeekInfo[] {
  const weeks: WeekInfo[] = [];
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  let currentDate = new Date(firstDay);

  // 월의 첫날이 월요일이 아니면 이전 주의 월요일로 이동
  const dayOfWeek = currentDate.getDay();
  const daysToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  currentDate.setDate(currentDate.getDate() - daysToMonday);

  let weekNumber = 1;

  while (currentDate <= lastDay || currentDate.getDay() !== 1) {
    const weekStart = new Date(currentDate);
    const weekEnd = new Date(currentDate);
    weekEnd.setDate(weekEnd.getDate() + 6);

    weeks.push({
      weekNumber,
      startDate: weekStart,
      endDate: weekEnd,
      dateRange: `${formatDate(weekStart)} - ${formatDate(weekEnd)}`
    });

    currentDate.setDate(currentDate.getDate() + 7);
    weekNumber++;

    // 다음 주의 시작이 다음 달이고, 이번 달의 날짜를 포함하지 않으면 종료
    if (currentDate.getMonth() > month && currentDate.getDate() > 7) {
      break;
    }
  }

  return weeks;
}

export function formatDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${month}.${day}`;
}

export function getMonthName(month: number): string {
  const months = [
    '1월', '2월', '3월', '4월', '5월', '6월',
    '7월', '8월', '9월', '10월', '11월', '12월'
  ];
  return months[month];
}

export function getDayOfWeek(date: Date): string {
  const days = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  return days[date.getDay()];
}

export function getCurrentDateInfo() {
  const today = new Date();
  return {
    year: today.getFullYear(),
    month: today.getMonth(),
    date: today.getDate(),
    dayOfWeek: getDayOfWeek(today),
    fullText: `${today.getFullYear()}년 ${getMonthName(today.getMonth())} ${today.getDate()}일 ${getDayOfWeek(today)}`
  };
}

export function getMinYear(): number {
  return new Date().getFullYear();
}

export function getMaxYear(): number {
  return new Date().getFullYear() + 40;
}
