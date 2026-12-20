const fullDateTimeFormatter = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

const timeOnlyFormatter = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
});

export function formatDrawTimestamp(iso: string | null | undefined): string {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return fullDateTimeFormatter.format(date);
}

export function formatSpinTime(iso: string | null | undefined): string {
  if (!iso) return 'Not revealed';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return timeOnlyFormatter.format(date);
}
