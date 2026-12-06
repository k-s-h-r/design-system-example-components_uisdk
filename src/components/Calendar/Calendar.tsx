'use client';

import {
  type CalendarDate,
  type CalendarDateTime,
  parseDate,
  toCalendarDate,
  type ZonedDateTime,
} from '@internationalized/date';
import {
  CalendarDay,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
  Calendar as SdkCalendar,
  CalendarGrid as SdkCalendarGrid,
} from '@ui-sdk/react/calendar';
import type { ComponentProps, ReactNode } from 'react';
import type { VariantProps } from 'tailwind-variants';
import { composeTailwindRenderProps, tv } from '../utils';

export type DateValue = CalendarDate | CalendarDateTime | ZonedDateTime;

export function dateToISO(value?: DateValue | string | null): string | null | undefined {
  if (typeof value === 'string') return value;
  if (value === null) return null;
  return value ? toCalendarDate(value).toString() : undefined;
}

const calendarStyles = tv({
  base: 'inline-flex w-max flex-col items-center text-oln-16N-100 text-solid-gray-800',
  variants: {
    isDisabled: {
      true: 'text-solid-gray-420 forced-colors:text-[GrayText]',
      false: '',
    },
    isInvalid: {
      true: '',
      false: '',
    },
  },
});

const calendarHeaderStyles = tv({
  base: 'flex items-center gap-2 p-4',
});

const calendarGridStyles = tv({
  base: 'mx-3 mb-2 w-auto table-fixed border-collapse',
});

const calendarHeaderCellStyles = tv({
  base: 'h-12 w-12 p-0 text-center font-bold text-solid-gray-700',
});

const calendarGridBodyStyles = tv({
  base: '[&_td]:p-1',
});

const calendarCellStyles = tv({
  base: [
    'relative isolate size-12 text-center outline-none underline-offset-3',
    'before:pointer-events-none before:absolute before:inset-1 before:-z-10 before:rounded-full',
    'not-data-selected:not-data-disabled:hover:underline not-data-selected:not-data-disabled:hover:before:border not-data-selected:not-data-disabled:hover:before:border-black not-data-selected:not-data-disabled:hover:before:bg-solid-gray-50',
    'not-data-selected:not-data-disabled:active:before:bg-solid-gray-100',
    'focus-visible:z-10 focus-visible:before:bg-yellow-300 focus-visible:before:outline-4 focus-visible:before:outline-black focus-visible:before:outline-offset-2 focus-visible:before:ring-2 focus-visible:before:ring-yellow-300',
    'data-selected:text-white data-selected:before:border data-selected:before:border-transparent data-selected:before:bg-key-900 data-selected:focus-visible:before:bg-key-900',
    'data-disabled:text-solid-gray-420 data-unavailable:text-solid-gray-600 data-unavailable:line-through',
    'data-today:font-bold data-today:underline',
  ],
});

export interface CalendarProps
  extends
    Omit<ComponentProps<typeof SdkCalendar>, 'mode' | 'value' | 'defaultValue' | 'onChange'>,
    VariantProps<typeof calendarStyles> {
  value?: DateValue | string | null;
  defaultValue?: DateValue | string | null;
  minValue?: DateValue;
  maxValue?: DateValue;
  defaultFocusedValue?: DateValue;
  focusedValue?: DateValue;
  isReadOnly?: boolean;
  onChange?: (date: CalendarDate | null) => void;
  onFocusChange?: (date: CalendarDate) => void;
  isDateUnavailable?: (date: CalendarDate) => boolean;
}

export function Calendar({
  className,
  value,
  defaultValue,
  focusedValue,
  defaultFocusedValue,
  minValue,
  maxValue,
  isDisabled,
  isInvalid,
  isReadOnly,
  onChange,
  onFocusChange,
  isDateUnavailable,
  ...props
}: CalendarProps) {
  return (
    <SdkCalendar
      aria-label='日付を選択'
      locale='ja-JP'
      {...props}
      mode='single'
      value={dateToISO(value)}
      defaultValue={dateToISO(defaultValue)}
      month={props.month ?? dateToISO(focusedValue)?.slice(0, 7)}
      defaultMonth={props.defaultMonth ?? dateToISO(defaultFocusedValue)?.slice(0, 7)}
      min={props.min ?? dateToISO(minValue)}
      max={props.max ?? dateToISO(maxValue)}
      unavailable={
        props.unavailable ?? (isDateUnavailable && ((date) => isDateUnavailable(parseDate(date))))
      }
      disabled={props.disabled ?? isDisabled}
      readOnly={props.readOnly ?? isReadOnly}
      aria-invalid={props['aria-invalid'] ?? isInvalid}
      className={(state) =>
        calendarStyles({
          isDisabled: state.disabled,
          className: typeof className === 'function' ? className(state) : className,
        })
      }
      onValueChange={(value, details) => {
        props.onValueChange?.(value, details);
        if (!details.canceled) onChange?.(typeof value === 'string' ? parseDate(value) : null);
      }}
      onFocusedChange={(value, details) => {
        props.onFocusedChange?.(value, details);
        if (value) onFocusChange?.(parseDate(value));
      }}
    />
  );
}

export type CalendarHeaderProps = ComponentProps<'div'>;

export function CalendarHeader({ className, ...props }: CalendarHeaderProps) {
  return <div {...props} className={calendarHeaderStyles({ className })} />;
}

export interface CalendarGridProps extends Omit<
  ComponentProps<typeof SdkCalendarGrid>,
  'children'
> {
  children?: ReactNode | ((date: CalendarDate) => ReactNode);
}

export function CalendarGrid({ children, className, ...props }: CalendarGridProps) {
  return (
    <SdkCalendarGrid
      {...props}
      className={composeTailwindRenderProps(className, calendarGridStyles())}
    >
      {children != null && typeof children !== 'function' ? (
        children
      ) : (
        <>
          <CalendarWeekdays>
            {(index) => <CalendarWeekday index={index} className={calendarHeaderCellStyles()} />}
          </CalendarWeekdays>
          <CalendarWeeks className={calendarGridBodyStyles()}>
            {({ date, hidden }) =>
              hidden ? (
                <td aria-hidden='true' />
              ) : typeof children === 'function' ? (
                children(parseDate(date))
              ) : (
                <CalendarCell date={date} />
              )
            }
          </CalendarWeeks>
        </>
      )}
    </SdkCalendarGrid>
  );
}

export interface CalendarCellProps extends Omit<ComponentProps<typeof CalendarDay>, 'value'> {
  date: CalendarDate | string;
}

export function CalendarCell({ date, className, ...props }: CalendarCellProps) {
  return (
    <CalendarDay
      {...props}
      value={dateToISO(date)}
      className={composeTailwindRenderProps(className, calendarCellStyles())}
    />
  );
}

export { calendarCellStyles, calendarGridStyles, calendarHeaderStyles, calendarStyles };
