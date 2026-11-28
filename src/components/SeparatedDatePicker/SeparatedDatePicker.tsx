'use client';

import { parseDate } from '@internationalized/date';
import { DateInputSegment, type DateInputSegmentData } from '@ui-sdk/react/date-input';
import { Children, type ComponentProps, createContext, isValidElement, useContext } from 'react';
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerCalendarButton,
  type DatePickerCalendarButtonProps,
  DatePickerContent,
  DatePickerInput,
  DatePickerPopover,
  type DatePickerProps,
  type DatePickerSize,
} from '../DatePicker';
import { Description, FieldError, Label } from '../FormControl';
import { composeTailwindRenderProps, tv } from '../utils';

const separatedDatePickerStyles = tv({ base: 'flex flex-col gap-2' });
const separatedDatePickerContentStyles = tv({ base: 'inline-flex flex-wrap items-start gap-4' });
const separatedDatePickerFieldStyles = tv({ base: 'inline-flex items-center gap-1' });
const separatedDatePickerInputStyles = tv({
  base: [
    'rounded-8 border border-solid-gray-600 bg-white px-3 text-right text-std-16N-170',
    'hover:border-black read-only:border-dashed data-invalid:border-error-1',
    'disabled:border-solid-gray-300 disabled:bg-solid-gray-50 disabled:text-solid-gray-420',
    'focus:outline-4 focus:outline-black focus:outline-offset-2 focus:ring-2 focus:ring-yellow-300',
  ],
  variants: {
    field: { year: 'w-20', month: 'w-16', day: 'w-16' },
    size: { lg: 'h-14', md: 'h-12', sm: 'h-10' },
  },
  defaultVariants: { size: 'lg' },
});

type SegmentContextValue = { segments: DateInputSegmentData[]; size?: DatePickerSize };
const SegmentContext = createContext<SegmentContextValue | null>(null);

export type SeparatedDatePickerProps = DatePickerProps;

export function SeparatedDatePicker({
  children,
  className,
  size,
  defaultValue,
  withCalendar,
  ...props
}: SeparatedDatePickerProps) {
  const parts = Children.toArray(children);
  const fields = parts.filter(
    (child) =>
      isValidElement(child) &&
      [SeparatedDatePickerYear, SeparatedDatePickerMonth, SeparatedDatePickerDate].some(
        (part) => child.type === part,
      ),
  );
  const auxiliaries = parts.filter(
    (child) =>
      isValidElement(child) && [Label, Description, FieldError].some((part) => child.type === part),
  );
  const trigger = parts.find(
    (child) => isValidElement(child) && child.type === SeparatedDatePickerCalendarButton,
  );
  const initialParts = [SeparatedDatePickerYear, SeparatedDatePickerMonth, SeparatedDatePickerDate]
    .map((part) =>
      parts.find((child) => isValidElement<SeparatedDatePartProps>(child) && child.type === part),
    )
    .map((child) =>
      isValidElement<SeparatedDatePartProps>(child) ? child.props.defaultValue : undefined,
    );
  const initialValue = [4, 2, 2]
    .map((length, index) => String(initialParts[index] ?? '').padStart(length, '0'))
    .join('-');
  const showCalendar = withCalendar ?? !!trigger;
  const fieldsToShow =
    fields.length > 0 ? (
      fields
    ) : (
      <>
        <SeparatedDatePickerYear />
        <SeparatedDatePickerMonth />
        <SeparatedDatePickerDate />
      </>
    );

  return (
    <DatePicker
      {...props}
      size={size}
      defaultValue={
        defaultValue ?? (initialParts.every(Boolean) ? validISODate(initialValue) : undefined)
      }
      className={separatedDatePickerStyles({ className })}
    >
      {auxiliaries}
      <DatePickerContent className={separatedDatePickerContentStyles()}>
        <DatePickerInput className='flex-wrap gap-4 rounded-none border-0 bg-transparent p-0 data-disabled:bg-transparent'>
          {({ segments }) => (
            <SegmentContext.Provider value={{ segments, size }}>
              {fieldsToShow}
            </SegmentContext.Provider>
          )}
        </DatePickerInput>
        {showCalendar && (trigger ?? <SeparatedDatePickerCalendarButton />)}
      </DatePickerContent>
      {showCalendar && (
        <DatePickerPopover>
          <DatePickerCalendar />
        </DatePickerPopover>
      )}
    </DatePicker>
  );
}

function validISODate(value: string): string | undefined {
  try {
    return parseDate(value).toString() === value ? value : undefined;
  } catch {
    return undefined;
  }
}

interface SeparatedDatePartProps
  extends Omit<ComponentProps<typeof DateInputSegment>, 'segment' | 'size'> {
  defaultValue?: string | number;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  size?: DatePickerSize;
}

function SeparatedDateField({
  className,
  field,
  unit,
  size,
  isDisabled,
  isInvalid,
  isReadOnly,
  defaultValue: _defaultValue,
  ...props
}: SeparatedDatePartProps & { field: 'year' | 'month' | 'day'; unit: string }) {
  const context = useContext(SegmentContext);
  const segment = context?.segments.find((segment) => segment.type === field);
  if (!segment) return null;

  return (
    <span className={separatedDatePickerFieldStyles()}>
      <DateInputSegment
        {...props}
        segment={segment}
        aria-label={props['aria-label'] ?? unit}
        aria-invalid={props['aria-invalid'] ?? isInvalid}
        disabled={props.disabled ?? isDisabled}
        readOnly={props.readOnly ?? isReadOnly}
        className={composeTailwindRenderProps(
          className,
          separatedDatePickerInputStyles({
            field,
            size: size ?? context?.size,
          }),
        )}
      />
      <span aria-hidden className='text-oln-16N-100 text-solid-gray-900'>
        {unit}
      </span>
    </span>
  );
}

export type SeparatedDatePickerYearProps = SeparatedDatePartProps;
export type SeparatedDatePickerMonthProps = SeparatedDatePartProps;
export type SeparatedDatePickerDateProps = SeparatedDatePartProps;

export function SeparatedDatePickerYear(props: SeparatedDatePickerYearProps) {
  return <SeparatedDateField {...props} field='year' unit='年' />;
}

export function SeparatedDatePickerMonth(props: SeparatedDatePickerMonthProps) {
  return <SeparatedDateField {...props} field='month' unit='月' />;
}

export function SeparatedDatePickerDate(props: SeparatedDatePickerDateProps) {
  return <SeparatedDateField {...props} field='day' unit='日' />;
}

export const SeparatedDatePickerCalendarButton = (props: DatePickerCalendarButtonProps) => (
  <DatePickerCalendarButton {...props} />
);

export type SeparatedDatePickerCalendarButtonProps = DatePickerCalendarButtonProps;

export {
  separatedDatePickerContentStyles,
  separatedDatePickerFieldStyles,
  separatedDatePickerInputStyles,
  separatedDatePickerStyles,
};
