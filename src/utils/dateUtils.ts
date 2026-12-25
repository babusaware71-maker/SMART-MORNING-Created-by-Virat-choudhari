import { Language } from '../types';

export function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseIsoDate(isoDate: string): Date {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return new Date();
  }
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

export function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getMonthDayKey(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${mm}-${dd}`;
}

export function getDayOfYear(isoDate: string): number {
  const date = parseIsoDate(isoDate);
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.max(1, Math.floor(diff / 86400000));
}

export function shiftDateToWeekday(isoDate: string, targetDayIndex: number): string {
  const date = parseIsoDate(isoDate);
  const currentDay = date.getDay();
  const diff = targetDayIndex - currentDay;
  date.setDate(date.getDate() + diff);
  return toIsoDate(date);
}

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

export function localizeDigits(input: string | number, lang: Language): string {
  const str = String(input);
  if (lang === 'en') return str;
  return str.replace(/[0-9]/g, (d) => DEVANAGARI_DIGITS[Number(d)]);
}

const MONTHS: Record<Language, string[]> = {
  en: [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ],
  mr: [
    'जानेवारी', 'फेब्रुवारी', 'मार्च', 'एप्रिल', 'मे', 'जून',
    'जुलै', 'ऑगस्ट', 'सप्टेंबर', 'ऑक्टोबर', 'नोव्हेंबर', 'डिसेंबर',
  ],
  hi: [
    'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
    'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर',
  ],
};

export function formatReadableDate(isoDate: string, lang: Language): string {
  const date = parseIsoDate(isoDate);
  const day = localizeDigits(date.getDate(), lang);
  const month = MONTHS[lang][date.getMonth()];
  const year = localizeDigits(date.getFullYear(), lang);
  return `${day} ${month} ${year}`;
}

export function formatShortDate(isoDate: string, lang: Language): string {
  const date = parseIsoDate(isoDate);
  const day = localizeDigits(date.getDate(), lang);
  const month = MONTHS[lang][date.getMonth()].slice(0, lang === 'en' ? 3 : undefined);
  return `${day} ${month}`;
}
