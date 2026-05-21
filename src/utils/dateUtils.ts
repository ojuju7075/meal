/**
 * Date Utility Functions for C-MAS High School Nutrition Service
 * Bound to Asia/Seoul Timezone (KST)
 */

export function getTodayKST(): Date {
  const now = new Date();
  
  // Create solid elements in Asia/Seoul timezone using Intl.DateTimeFormat
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
  
  const formatted = formatter.format(now); // "YYYY-MM-DD"
  const [year, month, day] = formatted.split('-').map(Number);
  
  // Return a local Date representation of that KST date at zero hours
  return new Date(year, month - 1, day, 0, 0, 0, 0);
}

export function formatKoreanDate(date: Date): string {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayName = days[date.getDay()];
  return `${month}월 ${day}일 ${dayName}요일`;
}

export function formatDateKey(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}${mm}${dd}`;
}

export function getWeekDates(date: Date): Date[] {
  const currentDay = date.getDay(); // 0 represents Sunday, 1 represents Monday
  // If today is Sunday(0), distance to Monday should be -6. Else 1 - day.
  const distanceToMonday = currentDay === 0 ? -6 : 1 - currentDay;
  
  const monday = new Date(date);
  monday.setDate(date.getDate() + distanceToMonday);
  
  const dates: Date[] = [];
  for (let i = 0; i < 5; i++) {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    dates.push(d);
  }
  return dates;
}

export function getWeekOfMonth(date: Date): { month: number; week: number } {
  // Find Thursday of this week to strictly identify the week container month.
  const currentDay = date.getDay();
  const distanceToThursday = currentDay === 0 ? -3 : 4 - currentDay;
  const thursday = new Date(date);
  thursday.setDate(date.getDate() + distanceToThursday);
  
  const year = thursday.getFullYear();
  const month = thursday.getMonth() + 1;
  
  const firstDayOfMonth = new Date(year, thursday.getMonth(), 1);
  const firstDayOfWeek = firstDayOfMonth.getDay();
  
  // Find the first Thursday of the month
  const offsetToThu = firstDayOfWeek <= 4 ? 4 - firstDayOfWeek : 11 - firstDayOfWeek;
  const firstThursday = new Date(firstDayOfMonth);
  firstThursday.setDate(1 + offsetToThu);
  
  const diffMs = thursday.getTime() - firstThursday.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  const week = 1 + Math.floor(diffDays / 7);
  
  return { month, week };
}

export function getDefaultSelectedDate(today: Date): Date {
  const day = today.getDay();
  if (day >= 1 && day <= 5) {
    return today;
  }
  
  // If weekend, choose next Monday to prepare upcoming week or previous Friday based on user preference
  const result = new Date(today);
  if (day === 0) { // Sunday -> Next Monday
    result.setDate(today.getDate() + 1);
  } else if (day === 6) { // Saturday -> Next Monday
    result.setDate(today.getDate() + 2);
  }
  return result;
}

export function getKoreanDayOfWeek(date: Date): string {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return days[date.getDay()];
}
