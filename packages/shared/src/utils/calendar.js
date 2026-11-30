/**
 * Calendar helpers: .ics download (Apple Calendar, Outlook, most phones) and a Google Calendar link.
 *
 * Event shape:
 * {
 *   title: 'Wedding of Aarohi & Kabir',
 *   start: '2027-02-13T09:15:00+05:30',   // ISO string with timezone offset
 *   end:   '2027-02-13T12:00:00+05:30',
 *   description: 'Muhurtham at 9:15 AM',
 *   location: 'ITC Grand Chola, 63 Mount Road, Guindy, Chennai',
 *   url: 'https://...' (optional)
 * }
 */

const pad = (n) => String(n).padStart(2, '0');

export function toICSDate(value) {
  const d = new Date(value);
  return (
    d.getUTCFullYear() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

const escapeText = (s = '') =>
  String(s).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

/** Fold lines longer than 75 octets, as RFC 5545 asks. */
function fold(line) {
  if (line.length <= 74) return line;
  const parts = [];
  let rest = line;
  parts.push(rest.slice(0, 74));
  rest = rest.slice(74);
  while (rest.length) {
    parts.push(' ' + rest.slice(0, 73));
    rest = rest.slice(73);
  }
  return parts.join('\r\n');
}

const slug = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

export function buildICS(events, calendarName = 'Wedding Celebrations') {
  const list = Array.isArray(events) ? events : [events];
  const stamp = toICSDate(new Date());
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//The Invitation Atelier//Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeText(calendarName)}`,
  ];
  for (const ev of list) {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${slug(ev.title)}-${toICSDate(ev.start)}@invitation-atelier`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${toICSDate(ev.start)}`,
      `DTEND:${toICSDate(ev.end || new Date(new Date(ev.start).getTime() + 3 * 36e5))}`,
      `SUMMARY:${escapeText(ev.title)}`,
      `DESCRIPTION:${escapeText(ev.description)}`,
      `LOCATION:${escapeText(ev.location)}`,
      ...(ev.url ? [`URL:${ev.url}`] : []),
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      `DESCRIPTION:${escapeText(ev.title)} is tomorrow`,
      'END:VALARM',
      'END:VEVENT'
    );
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n');
}

export function downloadICS(events, filename = 'wedding.ics') {
  const blob = new Blob([buildICS(events)], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.ics') ? filename : `${filename}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function googleCalendarUrl(ev) {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: ev.title,
    dates: `${toICSDate(ev.start)}/${toICSDate(ev.end || ev.start)}`,
    details: ev.description || '',
    location: ev.location || '',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
