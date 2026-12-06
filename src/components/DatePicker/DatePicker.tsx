'use client';

import { type CalendarDate, parseDate } from '@internationalized/date';
import type { ChangeDetails } from '@ui-sdk/core';
import { Popover, PopoverContent, PopoverTrigger } from '@ui-sdk/react/popover';
import {
  type ComponentProps,
  type KeyboardEvent,
  type ReactNode,
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
} from 'react';
import { Button } from '../Button';
import { dateToISO, type DateValue } from '../Calendar/Calendar';
import {
  CalendarWithMonthYearNavigation,
  type CalendarWithMonthYearNavigationProps,
} from '../Calendar/CalendarWithMonthYearNavigation';
import { renderRequirement, type RequirementOption } from '../FormControl/fieldHelpers';
import { InputText } from '../InputText';
import { tv } from '../utils';
import {
  type DateDraft,
  type DatePart,
  datePartLabels,
  dateParts,
  formatDate,
  normalizePart,
  splitDate,
} from './dateValue';

export type { DatePickerPrecision } from './dateValue';
export type DatePickerSize = 'sm' | 'md' | 'lg';
export type DatePickerChangeDetails =
  | Parameters<NonNullable<ComponentProps<typeof InputText>['onValueChange']>>[1]
  | Parameters<NonNullable<CalendarWithMonthYearNavigationProps['onValueChange']>>[1]
  | ChangeDetails<'reset'>;

const datePickerStyles = tv({ base: 'w-fit max-w-full min-w-0 text-solid-gray-800' });

const partsStyles = tv({
  base: 'flex w-fit max-w-full',
  variants: {
    layout: {
      consolidated:
        'rounded-8 border border-solid-gray-600 bg-(--date-input-background) py-0.5 ps-0.5 [--date-input-background:var(--color-white)] hover:border-solid-gray-900 focus-within:border-black forced-colors:focus-within:border-[Highlight]',
      separated: 'flex-wrap gap-x-4 gap-y-5 pt-3',
    },
    invalid: { true: '' },
    readOnly: { true: '' },
    disabled: { true: 'text-solid-gray-420 forced-colors:text-[GrayText]' },
  },
  compoundVariants: [
    {
      layout: 'consolidated',
      invalid: true,
      className: 'border-error-1 hover:border-red-1000 focus-within:border-red-1000',
    },
    {
      layout: 'consolidated',
      readOnly: true,
      className: 'border-dashed hover:border-solid-gray-600',
    },
    {
      layout: 'consolidated',
      disabled: true,
      className:
        'border-solid-gray-300 [--date-input-background:var(--color-solid-gray-50)] hover:border-solid-gray-300 forced-colors:border-[GrayText]',
    },
  ],
});

const partStyles = tv({
  base: 'relative inline-flex items-center',
  variants: {
    layout: {
      consolidated: '-ms-1 first:ms-0 last:pe-4',
      separated: '',
    },
  },
});

const partInputStyles = tv({
  base: 'min-w-0 flex-none',
  variants: {
    layout: {
      consolidated:
        '-me-1 h-auto self-stretch border-transparent bg-transparent px-0 pe-3 py-0 text-right text-current read-only:border-solid hover:[&:read-write]:border-transparent focus:border-solid-gray-600 focus:hover:[&:read-write]:border-solid-gray-600 aria-invalid:border-transparent aria-invalid:hover:[&:read-write]:border-transparent focus:aria-invalid:border-solid-gray-600 disabled:border-transparent disabled:bg-transparent forced-colors:disabled:border-transparent',
      separated: 'px-2 text-center',
    },
    part: { year: 'w-18', month: 'w-14', day: 'w-14' },
  },
  compoundVariants: [
    { layout: 'consolidated', part: 'year', className: 'w-16' },
    { layout: 'consolidated', part: ['month', 'day'], className: 'w-11' },
  ],
});

const partLabelStyles = tv({
  base: 'z-10 px-1 py-1 text-oln-16N-100',
  variants: {
    layout: {
      consolidated: 'relative bg-(--date-input-background)',
      separated: 'absolute -top-3 left-1/2 -translate-x-1/2 bg-white',
    },
  },
});

const sizeStyles = { sm: 'min-h-10', md: 'min-h-12', lg: 'min-h-14' };

function CalendarButtonIcons() {
  return (
    <>
      <svg aria-hidden='true' className='size-6' viewBox='0 0 24 24' fill='currentColor'>
        <path d='M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2V2Zm12 8H5v10h14V10Z' />
        <circle cx='9' cy='14' r='2.5' />
      </svg>
      <svg
        aria-hidden='true'
        className='size-4 group-aria-expanded:rotate-180'
        viewBox='0 0 16 16'
        fill='none'
      >
        <path d='m2.5 5.25 5.5 5.5 5.5-5.5' stroke='currentColor' />
      </svg>
    </>
  );
}

type CalendarOptions = Pick<
  CalendarWithMonthYearNavigationProps,
  | 'min'
  | 'max'
  | 'minValue'
  | 'maxValue'
  | 'unavailable'
  | 'today'
  | 'timeZone'
  | 'defaultMonth'
  | 'locale'
  | 'weekStartsOn'
>;

interface DatePickerSharedProps extends Pick<
  ComponentProps<'fieldset'>,
  | 'id'
  | 'className'
  | 'name'
  | 'form'
  | 'disabled'
  | 'aria-label'
  | 'aria-labelledby'
  | 'aria-describedby'
> {
  label?: ReactNode;
  description?: ReactNode;
  requirement?: RequirementOption;
  errorMessage?: ReactNode;
  layout?: 'consolidated' | 'separated';
  size?: DatePickerSize;
  autoComplete?: Partial<Record<DatePart, string>>;
  required?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  readOnly?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  onValueChange?: (value: string | null, details: DatePickerChangeDetails) => void;
}

type FullDateProps = CalendarOptions & {
  precision?: 'date';
  value?: DateValue | string | null;
  defaultValue?: DateValue | string | null;
  onChange?: (value: CalendarDate | null) => void;
  withCalendar?: boolean;
  closeOnSelect?: boolean;
};

type PartialDateProps = {
  precision: 'year-month' | 'month-day';
  value?: string | null;
  defaultValue?: string | null;
  onChange?: never;
  withCalendar?: never;
  closeOnSelect?: never;
} & { [Option in keyof CalendarOptions]?: never };

export type DatePickerProps = DatePickerSharedProps & (FullDateProps | PartialDateProps);

function isUnavailable(date: string, unavailable: CalendarOptions['unavailable']) {
  return [unavailable].flat().some((matcher) => {
    if (!matcher) return false;
    if (typeof matcher === 'function') return matcher(date);
    if (typeof matcher === 'string') return matcher === date;
    if ('from' in matcher) return matcher.from <= date && date <= matcher.to;
    if ('before' in matcher) return date < matcher.before;
    if ('after' in matcher) return date > matcher.after;
    return matcher.weekday.includes(new Date(`${date}T00:00:00Z`).getUTCDay());
  });
}

function moveBetweenParts(
  event: KeyboardEvent<HTMLInputElement>,
  nextId?: string,
  previousId?: string,
) {
  const input = event.currentTarget;
  if (
    event.nativeEvent.isComposing ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    input.selectionStart !== input.selectionEnd
  )
    return;

  const targetId =
    event.key === 'ArrowRight' && input.selectionEnd === input.value.length
      ? nextId
      : event.key === 'ArrowLeft' && input.selectionStart === 0
        ? previousId
        : undefined;
  const target = targetId && input.ownerDocument.getElementById(targetId);
  if (!(target instanceof HTMLInputElement)) return;
  event.preventDefault();
  target.focus();
  const caret = event.key === 'ArrowRight' ? 0 : target.value.length;
  target.setSelectionRange(caret, caret);
}

export function DatePicker({
  id,
  name,
  form,
  label,
  description,
  requirement,
  errorMessage,
  autoComplete,
  precision = 'date',
  layout = 'consolidated',
  size = 'lg',
  value,
  defaultValue,
  onChange,
  onValueChange,
  withCalendar,
  closeOnSelect = true,
  minValue,
  maxValue,
  min = dateToISO(minValue),
  max = dateToISO(maxValue),
  unavailable,
  defaultMonth,
  locale = 'ja-JP',
  weekStartsOn,
  today,
  timeZone,
  className,
  isRequired,
  required = isRequired,
  isDisabled,
  disabled = isDisabled,
  isReadOnly,
  readOnly = isReadOnly,
  isInvalid,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
}: DatePickerProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const labelId = `${fieldId}-label`;
  const descriptionId = `${fieldId}-description`;
  const errorId = `${fieldId}-error`;
  const firstInput = useRef<HTMLInputElement>(null);
  const externalValue = dateToISO(value);
  const suppliedValue =
    externalValue === undefined
      ? undefined
      : formatDate(splitDate(externalValue, precision), precision);
  const initialValue = dateToISO(defaultValue);
  const [edit, setEdit] = useState(() => ({
    draft: splitDate(suppliedValue === undefined ? initialValue : suppliedValue, precision),
    suppliedValue,
    precision,
  }));
  const [showError, setShowError] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calendarAnchor, setCalendarAnchor] = useState<HTMLDivElement | null>(null);
  const controlled = suppliedValue !== undefined;
  let draft = edit.draft;
  let currentValue = formatDate(draft, precision);

  if (
    edit.precision !== precision ||
    (controlled &&
      (edit.suppliedValue !== suppliedValue ||
        (currentValue !== null && currentValue !== suppliedValue)))
  ) {
    if (edit.precision !== precision || currentValue !== suppliedValue) {
      draft = splitDate(controlled ? suppliedValue : currentValue, precision);
      currentValue = formatDate(draft, precision);
    }
    setEdit({ draft, suppliedValue, precision });
  }

  const fields = dateParts[precision];
  const hasText = fields.some((part) => draft[part] !== '');
  const outOfRange =
    currentValue !== null &&
    precision === 'date' &&
    ((min && currentValue < min) ||
      (max && currentValue > max) ||
      isUnavailable(currentValue, unavailable));
  const validValue = outOfRange ? null : currentValue;
  const invalidDate = outOfRange || (currentValue === null && (hasText || required));
  const validationMessage = invalidDate
    ? hasText
      ? '入力した日付を確認してください。'
      : '日付を入力してください。'
    : '';
  const showInvalid = isInvalid || (showError && invalidDate);
  const message = showInvalid ? (errorMessage ?? validationMessage) : null;
  const groupLabelledBy = ariaLabelledBy ?? (label != null ? labelId : undefined);
  const describedBy =
    [ariaDescribedBy, description != null && descriptionId, message && errorId]
      .filter(Boolean)
      .join(' ') || undefined;

  function changeDraft(nextDraft: DateDraft, details: DatePickerChangeDetails) {
    const nextValue = formatDate(nextDraft, precision);
    if (nextValue !== currentValue || details.reason === 'reset') {
      onValueChange?.(nextValue, details);
      if (details.canceled) return false;
      if (precision === 'date') onChange?.(nextValue === null ? null : parseDate(nextValue));
    }
    setEdit({ draft: nextDraft, suppliedValue, precision });
    return true;
  }

  const resetDate = useEffectEvent((event: Event) => {
    queueMicrotask(() => {
      if (event.defaultPrevented) return;
      let canceled = false;
      const details: ChangeDetails<'reset'> = {
        reason: 'reset',
        source: 'programmatic',
        event: undefined,
        get canceled() {
          return canceled;
        },
        cancel() {
          canceled = true;
        },
      };
      if (changeDraft(splitDate(controlled ? suppliedValue : initialValue, precision), details)) {
        setShowError(false);
        setCalendarOpen(false);
      }
    });
  });

  useEffect(() => {
    const ownerForm = firstInput.current?.form;
    const handleReset = (event: Event) => resetDate(event);
    ownerForm?.addEventListener('reset', handleReset);
    return () => ownerForm?.removeEventListener('reset', handleReset);
  }, [form]);

  useEffect(() => {
    firstInput.current?.setCustomValidity(validationMessage);
  }, [validationMessage, precision]);

  return (
    <fieldset
      id={fieldId}
      className={datePickerStyles({ className })}
      aria-label={ariaLabel}
      aria-labelledby={groupLabelledBy}
      aria-describedby={describedBy}
      disabled={disabled}
      form={form}
    >
      {label != null && (
        <legend className='mb-2 text-std-17B-170'>
          <span id={labelId}>{label}</span>
          {renderRequirement(requirement, required)}
        </legend>
      )}
      {description != null && (
        <div id={descriptionId} className='mb-2 text-std-16N-170'>
          {description}
        </div>
      )}
      <div ref={setCalendarAnchor} className='flex w-fit max-w-full flex-wrap items-end gap-4'>
        <div
          className={partsStyles({
            layout,
            invalid: showInvalid,
            readOnly,
            disabled,
            className: layout === 'consolidated' ? sizeStyles[size] : undefined,
          })}
        >
          {fields.map((part, index) => {
            const inputId = `${fieldId}-${part}`;
            const unitId = `${inputId}-unit`;
            const previous = fields[index - 1];
            const next = fields[index + 1];
            return (
              <div key={part} className={partStyles({ layout })}>
                <InputText
                  id={inputId}
                  ref={index === 0 ? firstInput : undefined}
                  form={form}
                  type='text'
                  inputMode='numeric'
                  autoComplete={autoComplete?.[part]}
                  maxLength={part === 'year' ? 4 : 2}
                  size={size}
                  className={partInputStyles({ layout, part })}
                  value={draft[part]}
                  aria-labelledby={groupLabelledBy ? `${groupLabelledBy} ${unitId}` : undefined}
                  aria-label={
                    !groupLabelledBy && ariaLabel
                      ? `${ariaLabel} ${datePartLabels[part]}`
                      : undefined
                  }
                  aria-describedby={describedBy}
                  aria-invalid={showInvalid || undefined}
                  required={required}
                  readOnly={readOnly}
                  onValueChange={(text, details) => {
                    if (details.reason !== 'reset')
                      changeDraft({ ...draft, [part]: text }, details);
                  }}
                  onInvalid={() => setShowError(true)}
                  onBlur={(event) => {
                    if (!event.currentTarget.closest('fieldset')?.contains(event.relatedTarget))
                      setShowError(true);
                    const normalized = normalizePart(part, draft[part]);
                    if (normalized !== draft[part])
                      setEdit({
                        draft: { ...draft, [part]: normalized },
                        suppliedValue,
                        precision,
                      });
                  }}
                  onKeyDown={
                    layout === 'consolidated'
                      ? (event) =>
                          moveBetweenParts(
                            event,
                            next && `${fieldId}-${next}`,
                            previous && `${fieldId}-${previous}`,
                          )
                      : undefined
                  }
                />
                <label id={unitId} htmlFor={inputId} className={partLabelStyles({ layout })}>
                  {datePartLabels[part]}
                </label>
              </div>
            );
          })}
        </div>
        {withCalendar && (
          <Popover
            open={calendarOpen && !readOnly && !disabled}
            onOpenChange={setCalendarOpen}
            modal='trap-focus'
          >
            <PopoverTrigger
              render={
                <Button
                  size={size}
                  variant='secondary'
                  className={`min-w-0 gap-1 px-3 py-0 ${sizeStyles[size]}`}
                />
              }
              aria-label='カレンダーを開く'
              disabled={readOnly || disabled}
            >
              <CalendarButtonIcons />
            </PopoverTrigger>
            <PopoverContent
              aria-label='カレンダー'
              initialFocus='[data-slot="calendar-day"][tabindex="0"]'
              anchor={calendarAnchor}
              align='start'
              sideOffset={0}
              collisionPadding={8}
              className='z-20 w-max max-w-[calc(100vw-1rem)] max-h-(--available-height) overflow-auto rounded-8 border border-solid-gray-420 bg-white shadow-1 motion-safe:transition-opacity data-starting-style:opacity-0 data-ending-style:opacity-0'
            >
              <CalendarWithMonthYearNavigation
                value={validValue}
                min={min}
                max={max}
                unavailable={unavailable}
                defaultMonth={validValue?.slice(0, 7) ?? defaultMonth}
                locale={locale}
                weekStartsOn={weekStartsOn}
                showOutsideDays={false}
                today={today}
                timeZone={timeZone}
                onValueChange={(nextDate, details) => {
                  const selected = typeof nextDate === 'string' ? nextDate : null;
                  if (selected === null && nextDate !== null) return;
                  if (
                    changeDraft(splitDate(selected, precision), details) &&
                    closeOnSelect &&
                    selected
                  ) {
                    setCalendarOpen(false);
                  }
                }}
              />
            </PopoverContent>
          </Popover>
        )}
      </div>
      {name && <input type='hidden' name={name} form={form} value={validValue ?? ''} />}
      {message != null && message !== '' && (
        <div id={errorId} className='mt-2 text-error-1'>
          {message}
        </div>
      )}
    </fieldset>
  );
}

export { datePickerStyles };
