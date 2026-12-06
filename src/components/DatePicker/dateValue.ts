import { parseDate } from '@internationalized/date';

export const dateParts = {
  date: ['year', 'month', 'day'],
  'year-month': ['year', 'month'],
  'month-day': ['month', 'day'],
} as const;

export const datePartLabels = { year: '年', month: '月', day: '日' };
export type DatePart = keyof typeof datePartLabels;
export type DatePickerPrecision = keyof typeof dateParts;
export type DateDraft = Record<DatePart, string>;

export function splitDate(
  value: string | null | undefined,
  precision: DatePickerPrecision,
): DateDraft {
  const parts = (value ?? '').split('-');
  if (precision === 'month-day') {
    const [, , month = '', day = ''] = parts;
    return { year: '', month, day };
  }
  const [year = '', month = '', day = ''] = parts;
  return { year, month, day };
}

function normalizeDigits(text: string) {
  return text.replace(/[０-９]/g, (digit) => String(digit.charCodeAt(0) - 0xff10));
}

export function normalizePart(part: DatePart, text: string): string {
  const digits = normalizeDigits(text);
  return part !== 'year' && /^[1-9]$/.test(digits) ? digits.padStart(2, '0') : digits;
}

export function formatDate(draft: DateDraft, precision: DatePickerPrecision): string | null {
  // A leap year lets a yearless February 29 pass validation.
  const year = precision === 'month-day' ? '2000' : normalizePart('year', draft.year);
  const month = normalizePart('month', draft.month);
  const day = precision === 'year-month' ? '01' : normalizePart('day', draft.day);
  if (!/^\d{4}$/.test(year) || !/^\d{2}$/.test(month) || !/^\d{2}$/.test(day)) return null;

  const date = `${year}-${month}-${day}`;
  try {
    if (parseDate(date).toString() !== date) return null;
  } catch {
    return null;
  }
  if (precision === 'year-month') return date.slice(0, 7);
  if (precision === 'month-day') return `--${date.slice(5)}`;
  return date;
}
