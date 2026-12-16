const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function parts(dateStr) {
  const [y, m, d] = String(dateStr).split('-').map(Number);
  return { y, m, d };
}

/** 2026-12-12 -> 12 December 2026 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const { y, m, d } = parts(dateStr);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** 2026-12-12 -> 12 DEC 2026 */
export function shortDate(dateStr) {
  if (!dateStr) return '';
  const { y, m, d } = parts(dateStr);
  return `${String(d).padStart(2, '0')} ${MONTHS[m - 1].slice(0, 3).toUpperCase()} ${y}`;
}

export function monthShort(dateStr) {
  return MONTHS[parts(dateStr).m - 1].slice(0, 3).toUpperCase();
}

export function dayNumber(dateStr) {
  return String(parts(dateStr).d).padStart(2, '0');
}

/** 13:30 -> 01:30 PM */
export function formatTime(t) {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${String(hour).padStart(2, '0')}:${String(m).padStart(2, '0')} ${suffix}`;
}

export function formatTimeRange(start, end) {
  return `${formatTime(start)} – ${formatTime(end)}`;
}

export function formatFee(fee) {
  const n = Number(fee) || 0;
  return n === 0 ? 'Free entry' : `PKR ${n.toLocaleString('en-US')}`;
}

export function eventEnd(ev) {
  return new Date(`${ev.date}T${ev.endTime || '23:59'}:00`);
}

export function isPast(ev) {
  return eventEnd(ev).getTime() < Date.now();
}

export function seatsLeft(ev) {
  return Math.max(0, ev.capacity - ev.registered);
}

/** Registration status shown on cards and tables. */
export function getStatus(ev) {
  if (isPast(ev)) return { key: 'done', label: 'Completed' };
  const left = seatsLeft(ev);
  if (left === 0) return { key: 'full', label: 'Full' };
  if (left <= Math.ceil(ev.capacity * 0.15)) return { key: 'filling', label: 'Filling fast' };
  return { key: 'open', label: 'Open' };
}

export function makeTicketId(existingIds = []) {
  let id;
  do {
    const n = Math.floor(10000 + Math.random() * 89999);
    id = `SS-${new Date().getFullYear()}-${String(n).padStart(5, '0')}`;
  } while (existingIds.includes(id));
  return id;
}

export function firstName(name) {
  return String(name || 'Student').trim().split(/\s+/)[0] || 'Student';
}
