import type { Language } from './urls';

export function formatMonth(month: string, language: Language): string {
  if (language === 'vi') return month.slice(5) + '/' + month.slice(0, 4);
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(month + '-01T00:00:00Z'));
}
