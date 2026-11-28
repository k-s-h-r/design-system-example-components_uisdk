'use client';

import { type CalendarDate, getLocalTimeZone, parseDate, today } from '@internationalized/date';
import { DateInput, DateInputSegment } from '@ui-sdk/react/date-input';
import {
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarYearSelect,
  createDatePickerController,
  DatePickerPreset,
  DatePickerTrigger,
  DatePicker as SdkDatePicker,
  DatePickerContent as SdkDatePickerContent,
} from '@ui-sdk/react/date-picker';
import { Field } from '@ui-sdk/react/field';
import {
  type ComponentProps,
  createContext,
  type MouseEventHandler,
  type ReactNode,
  useContext,
  useState,
} from 'react';
import { Button, type ButtonProps, buttonStyles } from '../Button';
import { CalendarGrid, type DateValue, dateToISO } from '../Calendar/Calendar';
import { ArrowLeftIcon, ArrowRightIcon } from '../Calendar/CalendarWithMonthYearNavigation';
import { Description } from '../FormControl';
import {
  type FieldErrorContent,
  filterFieldChildren,
  type RequirementOption,
  renderFieldErrorMessage,
  renderFieldLabel,
} from '../FormControl/fieldHelpers';
import { selectStyles } from '../Select/Select';
import { composeTailwindRenderProps, tv } from '../utils';

export type DatePickerSize = 'lg' | 'md' | 'sm';

const datePickerStyles = tv({ base: 'group/date-picker flex w-fit max-w-full flex-col gap-2' });
const datePickerContentStyles = tv({ base: 'inline-flex flex-wrap items-start gap-2' });
const datePickerInputStyles = tv({
  base: [
    'inline-flex items-center rounded-8 border border-solid-gray-600 bg-white px-1 text-solid-gray-900',
    'data-readonly:border-dashed data-invalid:border-error-1',
    'hover:border-black data-invalid:hover:border-red-1000',
    'data-disabled:border-solid-gray-300 data-disabled:bg-solid-gray-50 data-disabled:text-solid-gray-420 forced-colors:data-disabled:border-[GrayText]',
  ],
  variants: { size: { lg: 'min-h-14', md: 'min-h-12', sm: 'min-h-10' } },
  defaultVariants: { size: 'lg' },
});
const datePickerSegmentStyles = tv({
  base: [
    'w-[2ch] rounded-4 bg-transparent p-0 text-right text-oln-16N-100',
    'placeholder:text-solid-gray-600 data-disabled:placeholder:text-solid-gray-420',
    'focus:outline-4 focus:outline-black focus:outline-offset-1 focus:ring-2 focus:ring-yellow-300',
  ],
});
const datePickerCalendarButtonStyles = tv({
  base: [
    'group inline-flex items-center justify-center gap-x-1 rounded-6 border border-blue-900 bg-white px-3 text-blue-900',
    'hover:bg-blue-50 active:bg-blue-100',
    'focus-visible:outline-4 focus-visible:outline-black focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-yellow-300',
    'disabled:border-solid-gray-400 disabled:text-solid-gray-400 aria-disabled:border-solid-gray-400 aria-disabled:text-solid-gray-400',
  ],
  variants: { size: { lg: 'h-14', md: 'h-12', sm: 'h-10' } },
  defaultVariants: { size: 'lg' },
});
const datePickerPopoverStyles = tv({
  base: [
    'z-20 w-max max-w-[calc(100vw-1rem)] max-h-(--available-height) overflow-auto rounded-8 border border-solid-gray-420 bg-white p-2 shadow-lg',
    'motion-safe:transition-opacity motion-safe:data-starting-style:opacity-0 motion-safe:data-ending-style:opacity-0',
  ],
});
const datePickerDialogStyles = tv({ base: 'outline-none' });
const datePickerCalendarStyles = tv({ base: 'grid gap-2 p-2' });
const datePickerCalendarHeaderStyles = tv({
  base: 'flex w-full items-center justify-between gap-2',
});
const datePickerCalendarYearSelectStyles = tv({ base: 'h-11 w-auto appearance-auto py-1 pr-2' });
const datePickerCalendarMonthHeadingStyles = tv({ base: 'min-w-12 text-center text-std-16B-170' });
const datePickerCalendarNavButtonStyles = tv({ base: 'size-11 min-w-0 p-0' });
const datePickerCalendarActionsStyles = tv({ base: 'flex w-full justify-between gap-4' });

type SdkPickerProps = ComponentProps<typeof SdkDatePicker>;
type SdkInputProps = ComponentProps<typeof DateInput>;
type PickerContext = {
  size?: DatePickerSize;
  input: Pick<
    SdkInputProps,
    | 'value'
    | 'defaultValue'
    | 'onValueChange'
    | 'required'
    | 'name'
    | 'form'
    | 'disabled'
    | 'readOnly'
    | 'min'
    | 'max'
    | 'locale'
    | 'unavailable'
  >;
  controller: ReturnType<typeof createDatePickerController>;
  today: string;
};

const DatePickerContext = createContext<PickerContext | null>(null);

export interface DatePickerProps
  extends Omit<
    SdkPickerProps,
    'value' | 'defaultValue' | 'mode' | 'children' | 'className' | 'ref' | 'onValueChange'
  > {
  children?: ReactNode;
  className?: string;
  value?: DateValue | string | null;
  defaultValue?: DateValue | string | null;
  minValue?: DateValue;
  maxValue?: DateValue;
  onChange?: (value: CalendarDate | null) => void;
  onValueChange?: (
    value: string | null,
    details:
      | Parameters<NonNullable<SdkPickerProps['onValueChange']>>[1]
      | Parameters<NonNullable<SdkInputProps['onValueChange']>>[1],
  ) => void;
  description?: ReactNode;
  errorMessage?: FieldErrorContent;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  label?: ReactNode;
  requirement?: RequirementOption;
  size?: DatePickerSize;
  withCalendar?: boolean;
}

export function DatePicker({
  children,
  className,
  description,
  errorMessage,
  isDisabled,
  isInvalid,
  isReadOnly,
  isRequired,
  label,
  requirement,
  size,
  withCalendar,
  minValue,
  maxValue,
  onChange,
  onValueChange,
  value,
  defaultValue,
  disabled = isDisabled,
  readOnly = isReadOnly,
  required = isRequired,
  min = dateToISO(minValue),
  max = dateToISO(maxValue),
  name,
  form,
  locale = 'ja-JP',
  controller,
  ...props
}: DatePickerProps) {
  const defaultISO = dateToISO(defaultValue);
  const [localValue, setLocalValue] = useState(defaultISO ?? null);
  const [defaultController] = useState(() => createDatePickerController());
  const selectedDate = value === undefined ? localValue : dateToISO(value);
  const pickerController = controller ?? defaultController;
  const currentDate = props.today ?? today(props.timeZone ?? getLocalTimeZone()).toString();

  const changeDate: NonNullable<DatePickerProps['onValueChange']> = (nextValue, details) => {
    onValueChange?.(nextValue, details);
    if (details.canceled) return;
    setLocalValue(nextValue);
    onChange?.(nextValue ? parseDate(nextValue) : null);
  };

  return (
    <Field className={datePickerStyles({ className })} disabled={disabled} invalid={isInvalid}>
      {renderFieldLabel(label, requirement, required)}
      {description != null ? <Description>{description}</Description> : null}
      <DatePickerContext.Provider
        value={{
          size,
          input: {
            value: selectedDate,
            defaultValue: defaultISO,
            onValueChange: changeDate,
            required,
            name,
            form,
            disabled,
            readOnly,
            min,
            max,
            locale,
            unavailable: props.unavailable,
          },
          controller: pickerController,
          today: currentDate,
        }}
      >
        <SdkDatePicker
          {...props}
          locale={locale}
          min={min}
          max={max}
          disabled={disabled}
          readOnly={readOnly}
          value={selectedDate}
          onValueChange={(value, details) =>
            changeDate(typeof value === 'string' ? value : null, details)
          }
          controller={pickerController}
          today={currentDate}
        >
          {children == null ? (
            <>
              <DatePickerContent>
                <DatePickerInput aria-label={props['aria-label']} />
                {withCalendar && <DatePickerCalendarButton />}
              </DatePickerContent>
              {withCalendar && (
                <DatePickerPopover>
                  <DatePickerCalendar />
                </DatePickerPopover>
              )}
            </>
          ) : (
            filterFieldChildren(children, {
              label: label != null,
              description: description != null,
              errorMessage: errorMessage != null,
            })
          )}
        </SdkDatePicker>
      </DatePickerContext.Provider>
      {renderFieldErrorMessage(errorMessage)}
    </Field>
  );
}

export type DatePickerContentProps = ComponentProps<'div'>;

export function DatePickerContent({ className, ...props }: DatePickerContentProps) {
  return <div {...props} className={datePickerContentStyles({ className })} />;
}

export interface DatePickerInputProps extends SdkInputProps {
  size?: DatePickerSize;
}

export function DatePickerInput({ className, children, size, ...props }: DatePickerInputProps) {
  const context = useContext(DatePickerContext);
  return (
    <DateInput
      locale='ja-JP'
      {...context?.input}
      {...props}
      className={composeTailwindRenderProps(
        className,
        datePickerInputStyles({ size: size ?? context?.size }),
      )}
    >
      {children ??
        (({ segments }) =>
          segments
            .filter((segment) => segment.editable)
            .map((segment) => <DatePickerSegment key={segment.key} segment={segment} />))}
    </DateInput>
  );
}

export type DatePickerSegmentProps = ComponentProps<typeof DateInputSegment>;

const units = { year: '年', month: '月', day: '日' } as const;

export function DatePickerSegment({ className, segment, ...props }: DatePickerSegmentProps) {
  const unit = units[segment.type as keyof typeof units];
  return (
    <span className='inline-flex items-center gap-1 px-1'>
      <DateInputSegment
        {...props}
        segment={segment}
        aria-label={props['aria-label'] ?? unit}
        className={composeTailwindRenderProps(
          className,
          datePickerSegmentStyles({
            className: segment.type === 'year' ? 'w-[4ch]' : undefined,
          }),
        )}
      />
      {unit && (
        <span aria-hidden className='text-oln-16N-100'>
          {unit}
        </span>
      )}
    </span>
  );
}

export interface DatePickerCalendarButtonProps
  extends Omit<
    ButtonProps,
    'className' | 'children' | 'style' | 'render' | 'size' | 'variant' | 'onClick'
  > {
  className?: string;
  children?: ReactNode;
  size?: DatePickerSize;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}

export function DatePickerCalendarButton({
  children,
  className,
  size,
  disabled,
  isDisabled,
  onPress,
  onClick,
  ...props
}: DatePickerCalendarButtonProps) {
  const context = useContext(DatePickerContext);
  const label = props['aria-label'] ?? 'カレンダーを開く';
  const content = children ?? (
    <>
      <svg aria-hidden={true} fill='none' height='24' viewBox='0 -960 960 960' width='24'>
        <path
          d='M360-300q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Z'
          fill='currentColor'
        />
      </svg>
      <svg aria-hidden={true} className='size-4 group-aria-expanded:rotate-180' viewBox='0 0 24 24'>
        <path d='M12 17.1L3 8L4 7L12 15L20 7L21 8L12 17.1Z' fill='currentColor' />
      </svg>
    </>
  );
  const buttonClass = datePickerCalendarButtonStyles({ size: size ?? context?.size, className });

  return context ? (
    <DatePickerTrigger
      {...props}
      disabled={disabled ?? isDisabled ?? context.input.readOnly}
      aria-label={label}
      className={buttonClass}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onPress?.(event);
      }}
    >
      {content}
    </DatePickerTrigger>
  ) : (
    <Button
      {...props}
      disabled={disabled ?? isDisabled}
      aria-label={label}
      onClick={onClick ? (event) => onClick(event as Parameters<typeof onClick>[0]) : undefined}
      onPress={onPress}
      className={buttonClass}
    >
      {content}
    </Button>
  );
}

export type DatePickerPopoverProps = ComponentProps<typeof SdkDatePickerContent>;

export function DatePickerPopover({ className, ...props }: DatePickerPopoverProps) {
  return (
    <SdkDatePickerContent
      aria-label='カレンダー'
      align='start'
      sideOffset={4}
      {...props}
      className={composeTailwindRenderProps(className, datePickerPopoverStyles())}
    />
  );
}

export type DatePickerDialogProps = ComponentProps<'div'>;

export function DatePickerDialog({ className, ...props }: DatePickerDialogProps) {
  return <div {...props} className={datePickerDialogStyles({ className })} />;
}

export interface DatePickerCalendarProps extends ComponentProps<'div'> {
  clearButtonLabel?: ReactNode;
  nextMonthLabel?: string;
  previousMonthLabel?: string;
  todayButtonLabel?: ReactNode;
  yearLabel?: string;
}

export function DatePickerCalendar({
  className,
  clearButtonLabel = '削除',
  nextMonthLabel = '次の月',
  previousMonthLabel = '前の月',
  todayButtonLabel = '今日',
  yearLabel = '年',
  ...props
}: DatePickerCalendarProps) {
  const context = useContext(DatePickerContext);
  const navButton = buttonStyles({
    variant: 'secondary',
    size: 'md',
    className: datePickerCalendarNavButtonStyles(),
  });

  return (
    <div {...props} className={datePickerCalendarStyles({ className })}>
      <div className={datePickerCalendarHeaderStyles()}>
        <CalendarYearSelect
          aria-label={yearLabel}
          className={selectStyles({ className: datePickerCalendarYearSelectStyles() })}
        />
        <CalendarPrevious className={navButton} aria-label={previousMonthLabel}>
          <ArrowLeftIcon />
        </CalendarPrevious>
        <CalendarHeading className={datePickerCalendarMonthHeadingStyles()}>
          {({ month }) => `${Number(month.slice(5))}月`}
        </CalendarHeading>
        <CalendarNext className={navButton} aria-label={nextMonthLabel}>
          <ArrowRightIcon />
        </CalendarNext>
      </div>
      <CalendarGrid />
      <div className={datePickerCalendarActionsStyles()}>
        <Button
          variant='tertiary'
          size='sm'
          disabled={!context?.input.value || context.input.readOnly}
          onClick={() => {
            context?.controller.clear();
          }}
        >
          {clearButtonLabel}
        </Button>
        {context && (
          <DatePickerPreset
            value={context.today}
            className={buttonStyles({ variant: 'secondary', size: 'sm' })}
          >
            {todayButtonLabel}
          </DatePickerPreset>
        )}
      </div>
    </div>
  );
}

export {
  datePickerCalendarActionsStyles,
  datePickerCalendarButtonStyles,
  datePickerCalendarHeaderStyles,
  datePickerCalendarMonthHeadingStyles,
  datePickerCalendarNavButtonStyles,
  datePickerCalendarStyles,
  datePickerCalendarYearSelectStyles,
  datePickerContentStyles,
  datePickerDialogStyles,
  datePickerInputStyles,
  datePickerPopoverStyles,
  datePickerSegmentStyles,
  datePickerStyles,
};
