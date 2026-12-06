'use client';

import { DatePicker, type DatePickerProps } from '../DatePicker';

export type SeparatedDatePickerProps = DatePickerProps;

export function SeparatedDatePicker(props: SeparatedDatePickerProps) {
  return <DatePicker {...props} layout='separated' />;
}
