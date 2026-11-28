'use client';

import { getLocalTimeZone, today } from '@internationalized/date';
import {
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarYearSelect,
  createCalendarController,
} from '@ui-sdk/react/calendar';
import { type ReactNode, useState } from 'react';
import { Button, buttonStyles } from '../Button';
import { selectStyles } from '../Select/Select';
import { tv } from '../utils';
import { Calendar, CalendarGrid, CalendarHeader, type CalendarProps } from './Calendar';

const calendarWithMonthYearNavigationStyles = tv({
  base: 'inline-flex flex-col items-start gap-4',
});

const calendarWithMonthYearNavigationActionsStyles = tv({
  base: 'flex self-stretch justify-between gap-4',
});

const calendarWithMonthYearNavigationMonthHeadingStyles = tv({
  base: 'w-14 text-center text-std-16B-170',
});

const calendarWithMonthYearNavigationYearSelectStyles = tv({
  base: 'h-11 py-1',
});

const calendarWithMonthYearNavigationNavButtonStyles = tv({
  base: 'size-11 min-w-0 p-0',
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
      <Calendar {...props} controller={calendar}>
        {(state) => (
          <>
            <CalendarHeader className='w-full gap-2'>
              <CalendarYearSelect
                aria-label={yearLabel}
                className={selectStyles({
                  className: calendarWithMonthYearNavigationYearSelectStyles({
                    className: 'w-auto appearance-auto pr-2',
                  }),
                })}
              />
              <CalendarPrevious className={navStyles} aria-label={previousMonthLabel}>
                <ArrowLeftIcon />
              </CalendarPrevious>
              <CalendarHeading className={calendarWithMonthYearNavigationMonthHeadingStyles()}>
                {({ month }) => `${Number(month.slice(5))}月`}
              </CalendarHeading>
              <CalendarNext className={navStyles} aria-label={nextMonthLabel}>
                <ArrowRightIcon />
              </CalendarNext>
            </CalendarHeader>
            <CalendarGrid />
            <div
              className={calendarWithMonthYearNavigationActionsStyles({ className: 'px-4 pb-4' })}
            >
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
