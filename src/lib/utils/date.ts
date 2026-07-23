const RELATIVE_UNITS: Array<[Intl.RelativeTimeFormatUnit, number]> = [
  ['year', 1000 * 60 * 60 * 24 * 365],
  ['month', 1000 * 60 * 60 * 24 * 30],
  ['week', 1000 * 60 * 60 * 24 * 7],
  ['day', 1000 * 60 * 60 * 24],
  ['hour', 1000 * 60 * 60],
  ['minute', 1000 * 60],
];

const formatter = new Intl.RelativeTimeFormat('es', { numeric: 'auto' });

/** Formats a timestamp as a short, human-friendly relative string (e.g. "hace 2 h"). */
export function formatRelativeTime(timestamp: number): string {
  const diff = timestamp - Date.now();

  for (const [unit, ms] of RELATIVE_UNITS) {
    const value = Math.round(diff / ms);
    if (Math.abs(value) >= 1) {
      return formatter.format(value, unit);
    }
  }

  return 'ahora mismo';
}

export function formatAbsoluteDate(timestamp: number): string {
  return new Intl.DateTimeFormat('es', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(timestamp));
}
