/**
 * Date formatting pinned to the wedding's own time zone, so a guest abroad still sees
 * "9:15 AM" for a 9:15 AM muhurtham in India.
 */
export const DEFAULT_TZ = 'Asia/Kolkata';

export function formatDate(iso, options = {}, timeZone = DEFAULT_TZ, locale = 'en-IN') {
  return new Intl.DateTimeFormat(locale, { timeZone, ...options }).format(new Date(iso));
}

export const longDate = (iso, tz) =>
  formatDate(iso, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }, tz);

export const weekday = (iso, tz) => formatDate(iso, { weekday: 'long' }, tz);
export const dayNum = (iso, tz) => formatDate(iso, { day: '2-digit' }, tz);
export const monthName = (iso, tz) => formatDate(iso, { month: 'long' }, tz);
export const yearNum = (iso, tz) => formatDate(iso, { year: 'numeric' }, tz);

export const time = (iso, tz) =>
  formatDate(iso, { hour: 'numeric', minute: '2-digit', hour12: true }, tz).toUpperCase();

/** 13 · 02 · 2027 */
export const dotDate = (iso, tz, sep = ' · ') => {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz || DEFAULT_TZ,
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).formatToParts(new Date(iso));
  const get = (t) => parts.find((p) => p.type === t)?.value;
  return [get('day'), get('month'), get('year')].join(sep);
};

export const timeRange = (start, end, tz) => (end ? `${time(start, tz)} – ${time(end, tz)}` : time(start, tz));

/**
 * Birthdays repeat yearly. Given 'MM-DD', returns whether today is the day (viewer's local date)
 * and the ISO timestamp of the next occurrence (for a countdown).
 */
export function birthdayStatus(monthDay, now = new Date()) {
  const [m, d] = monthDay.split('-').map(Number);
  const isToday = now.getMonth() + 1 === m && now.getDate() === d;
  let next = new Date(now.getFullYear(), m - 1, d);
  if (next <= now && !isToday) next = new Date(now.getFullYear() + 1, m - 1, d);
  return { isToday, next: next.toISOString() };
}
