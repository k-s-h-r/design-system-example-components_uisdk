import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, expect, it } from 'vitest';
import { DatePicker } from './DatePicker';

afterEach(cleanup);

it('keeps focus on the year when typing fills it', () => {
  render(<DatePicker label='開始日' />);
  const year = screen.getByLabelText(/年$/);
  act(() => year.focus());
  const beforeInput = new InputEvent('beforeinput', {
    bubbles: true,
    cancelable: true,
    inputType: 'insertText',
    data: '2027',
  });
  if (fireEvent(year, beforeInput)) {
    fireEvent.input(year, { target: { value: '2027' }, data: '2027', inputType: 'insertText' });
  }
  expect(document.activeElement).toBe(year);
});

it('submits an actual year and month without adding a day', () => {
  render(
    <form aria-label='対象年月のフォーム'>
      <DatePicker label='対象年月' name='target' precision='year-month' defaultValue='2026-04' />
    </form>,
  );

  const form = screen.getByRole<HTMLFormElement>('form', { name: '対象年月のフォーム' });
  expect(new FormData(form).getAll('target')).toEqual(['2026-04']);
  expect(screen.queryByLabelText(/日$/)).toBeNull();
});

it('accepts full-width digits and month/day without inventing a year in the submitted value', () => {
  render(
    <form aria-label='記念日のフォーム'>
      <DatePicker name='anniversary' label='記念日' precision='month-day' layout='separated' />
    </form>,
  );

  const form = screen.getByRole<HTMLFormElement>('form', { name: '記念日のフォーム' });
  const month = screen.getByLabelText<HTMLInputElement>('記念日 月');
  const day = screen.getByLabelText('記念日 日');
  expect(form.checkValidity()).toBe(true);
  fireEvent.input(month, { target: { value: '２' } });
  expect(form.checkValidity()).toBe(false);
  fireEvent.blur(month, { relatedTarget: day });
  expect(month.value).toBe('02');
  fireEvent.input(day, { target: { value: '２９' } });
  expect(form.checkValidity()).toBe(true);
  expect(new FormData(form).get('anniversary')).toBe('--02-29');
});

it('blocks an invalid date in a named field and announces the error after validation', () => {
  render(
    <form aria-label='希望日のフォーム'>
      <DatePicker
        label='希望日'
        name='date'
        defaultValue='2026-02-30'
        errorMessage='日付を確認してください。'
      />
    </form>,
  );

  const form = screen.getByRole<HTMLFormElement>('form', { name: '希望日のフォーム' });
  expect(screen.queryByText('日付を確認してください。')).toBeNull();
  act(() => {
    expect(form.checkValidity()).toBe(false);
  });
  const message = screen.getByText('日付を確認してください。');
  expect(screen.getByLabelText('希望日 年').getAttribute('aria-describedby')).toContain(message.id);
  expect(new FormData(form).get('date')).toBe('');
});

it('applies the calendar constraints to typed dates', () => {
  render(
    <form aria-label='予約フォーム'>
      <DatePicker
        defaultValue='2026-04-04'
        label='希望日'
        min='2026-04-05'
        name='date'
        unavailable={['2026-04-06']}
        withCalendar
      />
    </form>,
  );

  const form = screen.getByRole<HTMLFormElement>('form', { name: '予約フォーム' });
  const day = screen.getByLabelText('希望日 日');
  act(() => expect(form.checkValidity()).toBe(false));
  fireEvent.input(day, { target: { value: '06' } });
  act(() => expect(form.checkValidity()).toBe(false));
  fireEvent.input(day, { target: { value: '07' } });
  expect(form.checkValidity()).toBe(true);
  expect(new FormData(form).getAll('date')).toEqual(['2026-04-07']);
});

it('keeps incomplete edits in a controlled picker and reports the completed date as CalendarDate', () => {
  const changes: Array<string | null> = [];
  function Controlled() {
    const [value, setValue] = useState<string | null>('2026-04-01');
    return (
      <DatePicker
        label='開始日'
        value={value}
        onValueChange={setValue}
        onChange={(next) => changes.push(next?.toString() ?? null)}
      />
    );
  }
  render(<Controlled />);

  const year = screen.getByLabelText<HTMLInputElement>('開始日 年');
  fireEvent.input(year, { target: { value: '202' } });
  expect(year.value).toBe('202');
  expect(screen.getByLabelText<HTMLInputElement>('開始日 月').value).toBe('04');
  fireEvent.input(year, { target: { value: '2028' } });
  expect(year.value).toBe('2028');
  expect(changes).toEqual([null, '2028-04-01']);
});

it('uses the controlled value when a completed change is declined by the parent', () => {
  const { rerender } = render(<DatePicker label='開始日' value='2026-4-1' />);
  const day = screen.getByLabelText<HTMLInputElement>('開始日 日');
  fireEvent.input(day, { target: { value: '15' } });
  expect(day.value).toMatch(/^0?1$/);

  rerender(<DatePicker label='開始日' value='2026-04-16' />);
  expect(day.value).toBe('16');
});

it('restores the default on reset of an external form', async () => {
  render(
    <>
      <form id='booking' aria-label='予約フォーム' />
      <DatePicker form='booking' label='開始日' name='date' defaultValue='2026-07-07' />
    </>,
  );

  const form = screen.getByRole<HTMLFormElement>('form', { name: '予約フォーム' });
  const day = screen.getByLabelText<HTMLInputElement>('開始日 日');
  fireEvent.input(day, { target: { value: '13' } });
  expect(new FormData(form).get('date')).toBe('2026-07-13');
  await act(async () => form.reset());
  expect(day.value).toBe('07');
  expect(new FormData(form).get('date')).toBe('2026-07-07');
});

it('moves between consolidated parts with arrow keys only at their caret boundaries', () => {
  const { rerender } = render(<DatePicker label='開始日' defaultValue='2026-04-01' />);
  const year = screen.getByLabelText<HTMLInputElement>('開始日 年');
  const month = screen.getByLabelText<HTMLInputElement>('開始日 月');
  act(() => year.focus());
  year.setSelectionRange(2, 2);
  fireEvent.keyDown(year, { key: 'ArrowRight' });
  expect(document.activeElement).toBe(year);

  year.setSelectionRange(4, 4);
  fireEvent.keyDown(year, { key: 'ArrowRight' });
  expect(document.activeElement).toBe(month);
  expect(month.selectionStart).toBe(0);

  rerender(<DatePicker label='開始日' defaultValue='2026-04-01' layout='separated' />);
  fireEvent.keyDown(month, { key: 'ArrowLeft' });
  expect(document.activeElement).toBe(month);
});
