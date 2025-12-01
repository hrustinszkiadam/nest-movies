export function getTomorrowDate(): string {
  const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
  tomorrow.setHours(12, 0, 0, 0);
  return tomorrow.toISOString().slice(0, 16);
}

export function formatDate(date: Date, time: boolean = false): string {
  return new Intl.DateTimeFormat('hu-HU', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: time ? '2-digit' : undefined,
    minute: time ? '2-digit' : undefined,
  }).format(date);
}
