import type { Lang } from './routes';
import type { WellEvent } from '../data/events';

/** Dates are handled as whole days (days since 1970), so time zones cannot shift them. */
export const toDay = (iso: string) => Date.parse(iso) / 864e5;
export const fromDay = (day: number) => new Date(day * 864e5);

/** Today in Việt Nam. */
export const today = () =>
  toDay(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()));

/** Months are counted from year 0, so December to January needs no special case. */
export const monthOf = (day: number) => fromDay(day).getUTCFullYear() * 12 + fromDay(day).getUTCMonth();
export const firstDayOf = (month: number) => Date.UTC(Math.floor(month / 12), month % 12, 1) / 864e5;

const EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const monthName = (month: number, lang: Lang) => (lang === 'vi' ? `Tháng ${(month % 12) + 1}` : EN[month % 12]);
export const yearOf = (month: number) => Math.floor(month / 12);

export function dateRange(event: WellEvent, lang: Lang): string {
  const a = fromDay(toDay(event.start));
  const b = fromDay(toDay(event.end));
  const month = (d: Date) => (lang === 'vi' ? `/${d.getUTCMonth() + 1}` : ` ${EN[d.getUTCMonth()].slice(0, 3)}`);
  if (event.start === event.end) return a.getUTCDate() + month(a);
  if (a.getUTCMonth() === b.getUTCMonth()) return `${a.getUTCDate()}–${b.getUTCDate()}${month(b)}`;
  return `${a.getUTCDate()}${month(a)} – ${b.getUTCDate()}${month(b)}`;
}

/** Link that opens Google Calendar with the event filled in. */
export function googleCalendarUrl(event: WellEvent, place: string): string {
  const stamp = (day: number) => fromDay(day).toISOString().slice(0, 10).replace(/-/g, '');
  const dates = `${stamp(toDay(event.start))}/${stamp(toDay(event.end) + 1)}`;
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.name)}&dates=${dates}&location=${encodeURIComponent(place)}`;
}
