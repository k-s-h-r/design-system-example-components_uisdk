'use client';

import { CalendarDate, getLocalTimeZone, today } from '@internationalized/date';
import {
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarYearSelect,
  createCalendarController,
} from '@ui-sdk/react/calendar';
import { type ReactNode, useState } from 'react';
import { Button, buttonStyles } from '../Button';
import { Select } from '../Select';
import { composeTailwindRenderProps, tv } from '../utils';
import {
  Calendar,
  CalendarCell,
  CalendarGrid,
  CalendarHeader,
  type CalendarProps,
} from './Calendar';

const calendarWithMonthYearNavigationStyles = tv({
  base: 'grid w-[23rem] max-w-full',
});

const calendarWithMonthYearNavigationActionsStyles = tv({
  base: 'flex w-full justify-between gap-4 p-4',
});

const calendarWithMonthYearNavigationMonthHeadingStyles = tv({
  base: 'w-14 text-center text-oln-16N-100',
});

const calendarWithMonthYearNavigationYearSelectStyles = tv({
  base: 'text-oln-16N-100',
});

const calendarWithMonthYearNavigationNavButtonStyles = tv({
  base: 'h-10 min-h-10 w-11 min-w-0',
});

const japaneseYear = new Intl.DateTimeFormat('ja-JP-u-ca-japanese', {
  era: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

function ArrowLeftIcon() {
  return (
    <svg
      aria-hidden={true}
      className='mx-auto'
      fill='none'
      height='16'
      viewBox='0 0 16 16'
      width='16'
    >
      <path d='m5.27 8 5.33-5.33-.93-.94L3.4 8l6.27 6.27.93-.94L5.27 8Z' fill='currentColor' />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      aria-hidden={true}
      className='mx-auto'
      fill='none'
      height='16'
      viewBox='0 0 16 16'
      width='16'
    >
      <path d='m6 1.73-.93.94L10.4 8l-5.33 5.33.93.94L12.27 8 6 1.73Z' fill='currentColor' />
    </svg>
  );
}

export interface CalendarWithMonthYearNavigationProps extends Omit<CalendarProps, 'children'> {
  clearButtonLabel?: ReactNode;
  nextMonthLabel?: string;
  previousMonthLabel?: string;
  todayButtonLabel?: ReactNode;
  yearLabel?: string;
}

export function CalendarWithMonthYearNavigation({
  clearButtonLabel = '削除',
  nextMonthLabel = '次の月',
  previousMonthLabel = '前の月',
  todayButtonLabel = '今日',
  yearLabel = '年',
  locale = 'ja-JP',
  className,
  controller,
  ...props
}: CalendarWithMonthYearNavigationProps) {
  const [defaultController] = useState(() => createCalendarController());
  const calendar = controller ?? defaultController;
  const navStyles = buttonStyles({
    variant: 'secondary',
    size: 'md',
    className: calendarWithMonthYearNavigationNavButtonStyles(),
  });

  return (
    <div className={calendarWithMonthYearNavigationStyles()}>
      <Calendar
        {...props}
        className={composeTailwindRenderProps(className, 'w-full')}
        controller={calendar}
        locale={locale}
      >
        {(state) => (
          <>
            <CalendarHeader className='w-full flex-wrap justify-center'>
              <CalendarYearSelect
                aria-label={yearLabel}
                render={
                  <Select
                    blockSize='sm'
                    outerClassName='min-w-46 flex-1 [&_svg]:right-2'
                    className={calendarWithMonthYearNavigationYearSelectStyles()}
                  />
                }
              >
                {({ options }) =>
                  options.map(({ value, label, disabled }) => (
                    <option key={value} value={value} disabled={disabled}>
                      {locale.startsWith('ja')
                        ? `${label}(${japaneseYear.format(new CalendarDate(value, 1, 1).toDate('UTC'))})`
                        : label}
                    </option>
                  ))
                }
              </CalendarYearSelect>
              <div className='flex items-center'>
                <CalendarPrevious className={navStyles} aria-label={previousMonthLabel}>
                  <ArrowLeftIcon />
                </CalendarPrevious>
                <CalendarHeading className={calendarWithMonthYearNavigationMonthHeadingStyles()}>
                  {({ month }) => `${Number(month.slice(5))}月`}
                </CalendarHeading>
                <CalendarNext className={navStyles} aria-label={nextMonthLabel}>
                  <ArrowRightIcon />
                </CalendarNext>
              </div>
            </CalendarHeader>
            <CalendarGrid className='mb-0 w-[calc(100%-1.5rem)] border-spacing-2 text-oln-16N-100 text-solid-gray-800 [&_th]:text-solid-gray-700'>
              {(date) => (
                <CalendarCell
                  date={date}
                  className='data-today:focus-visible:font-normal data-today:focus-visible:no-underline data-selected:focus-visible:outline-black'
                >
                  {date.day}
                </CalendarCell>
              )}
            </CalendarGrid>
            <div className={calendarWithMonthYearNavigationActionsStyles()}>
              <Button
                variant='tertiary'
                size='sm'
                disabled={state.disabled || state.readOnly || state.value == null}
                onClick={() => {
                  calendar.setValue(null);
                }}
              >
                {clearButtonLabel}
              </Button>
              <Button
                variant='secondary'
                size='sm'
                disabled={state.disabled || state.readOnly}
                onClick={() => {
                  const date =
                    props.today ?? today(props.timeZone ?? getLocalTimeZone()).toString();
                  if (calendar.setValue(date) || calendar.getValue() === date) calendar.focus(date);
                }}
              >
                {todayButtonLabel}
              </Button>
            </div>
          </>
        )}
      </Calendar>
    </div>
  );
}

export {
  ArrowLeftIcon,
  ArrowRightIcon,
  calendarWithMonthYearNavigationActionsStyles,
  calendarWithMonthYearNavigationMonthHeadingStyles,
  calendarWithMonthYearNavigationNavButtonStyles,
  calendarWithMonthYearNavigationStyles,
  calendarWithMonthYearNavigationYearSelectStyles,
};
