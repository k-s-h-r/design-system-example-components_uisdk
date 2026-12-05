'use client';

import { Field } from '@ui-sdk/react/field';
import {
  RadioIndicator,
  Radio as SdkRadio,
  RadioGroup as SdkRadioGroup,
} from '@ui-sdk/react/radio';
import {
  type ComponentProps,
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useId,
  useState,
} from 'react';
import type { VariantProps } from 'tailwind-variants';
import { Description } from '../FormControl';
import {
  type FieldErrorContent,
  type RequirementOption,
  renderFieldErrorMessage,
  renderFieldLabel,
  splitFieldChildren,
} from '../FormControl/fieldHelpers';
import { composeTailwindRenderProps, tv } from '../utils';

const radioStyles = tv({
  base: [
    'group relative flex w-fit items-center py-2 text-solid-gray-800 transition',
    'touch-manipulation [-webkit-tap-highlight-color:transparent]',
  ],
  variants: {
    size: {
      sm: 'gap-1 text-dns-16N-130',
      md: 'gap-2 text-dns-16N-130',
      lg: 'gap-3 text-dns-17N-130',
    },
    isDisabled: {
      true: 'text-solid-gray-600 forced-colors:text-[GrayText]',
    },
    isInvalid: {
      true: '',
    },
  },
  compoundVariants: [
    {
      isDisabled: true,
      isInvalid: true,
      className: 'text-solid-gray-600',
    },
  ],
  defaultVariants: {
    size: 'sm',
  },
});

const boxStyles = tv({
  base: [
    'box-content shrink-0 rounded-full border-solid',
    'inline-flex items-center justify-center transition',
    'group-data-invalid/choice-field:border-error-1 group-data-invalid/choice-field:aria-checked:border-error-1',
    'focus-visible:outline-4 focus-visible:outline-black focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-yellow-300',
    'forced-colors:border-[ButtonText] forced-colors:aria-checked:border-[Highlight] forced-colors:aria-disabled:border-[GrayText] forced-colors:disabled:border-[GrayText]',
    'group-hover:ring-solid-gray-420 group-hover:ring-3',
  ],
  variants: {
    size: {
      sm: 'border-2 size-3.5',
      md: 'border-2 size-4.5',
      lg: 'border-3 size-6',
    },
    isSelected: {
      false: ['[--color:theme(colors.solid-gray.600)]', 'bg-white border-(--color)'],
      true: [
        '[--color:theme(colors.blue.900)]',
        'bg-white border-(--color)',
        'group-hover:[--color:theme(colors.blue.1100)]',
      ],
    },
    isInvalid: {
      true: ['[--color:theme(colors.error-1)]', 'group-hover:[--color:theme(colors.red.1000)]'],
    },
    isDisabled: {
      true: [
        '[--color:theme(colors.solid-gray.300)]',
        'group-hover:[--color:theme(colors.solid-gray.300)]',
        'group-hover:ring-0',
      ],
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const indicatorStyles = tv({
  base: 'rounded-full bg-(--color) transition forced-colors:bg-[Highlight]',
  variants: {
    size: {
      sm: 'size-2',
      md: 'size-2',
      lg: 'size-3',
    },
    isDisabled: {
      true: 'bg-solid-gray-300',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

const radioGroupItemsStyles = tv({
  base: 'flex gap-3',
  variants: {
    orientation: {
      vertical: 'flex-col',
      horizontal: 'flex-row flex-wrap gap-x-6 gap-y-3',
    },
  },
  defaultVariants: {
    orientation: 'vertical',
  },
});

const RadioGroupContext = createContext<{
  invalid: boolean;
  ariaDisabledValues: Set<string>;
} | null>(null);

export interface RadioGroupProps
  extends
    Omit<ComponentProps<typeof SdkRadioGroup>, 'children' | 'className'>,
    VariantProps<typeof radioGroupItemsStyles> {
  className?: string;
  label?: ReactNode;
  children?: ReactNode;
  description?: ReactNode;
  errorMessage?: FieldErrorContent;
  requirement?: RequirementOption;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isReadOnly?: boolean;
  isRequired?: boolean;
  onChange?: (value: string | null) => void;
}

export interface RadioProps
  extends
    Omit<ComponentProps<typeof SdkRadio>, 'className' | 'children'>,
    VariantProps<typeof radioStyles> {
  className?: string;
  children?: ReactNode;
}

export function RadioGroup({
  label,
  children,
  description,
  errorMessage,
  orientation,
  requirement,
  className,
  isDisabled,
  isInvalid,
  isReadOnly,
  isRequired,
  onChange,
  onValueChange,
  disabled,
  readOnly,
  required,
  ...props
}: RadioGroupProps) {
  const [ariaDisabledValues] = useState(() => new Set<string>());
  const { contentChildren, descriptionChild, errorMessageChild, labelChild } = splitFieldChildren(
    children,
    { label: label == null, description: description == null, errorMessage: errorMessage == null },
  );

  return (
    <Field
      invalid={isInvalid}
      className={composeTailwindRenderProps(className, 'group/choice-field flex flex-col gap-2')}
    >
      {renderFieldLabel(label, requirement, required ?? isRequired) ?? labelChild}
      {description != null ? <Description>{description}</Description> : descriptionChild}
      <SdkRadioGroup
        {...props}
        disabled={disabled ?? isDisabled}
        readOnly={readOnly ?? isReadOnly}
        required={required ?? isRequired}
        onValueChange={(value, details) => {
          if (
            value !== null &&
            ariaDisabledValues.has(value) &&
            (details.reason === 'item-press' || details.reason === 'list-navigation')
          ) {
            details.cancel();
            return;
          }
          onValueChange?.(value, details);
          if (!details.canceled) onChange?.(value);
        }}
        className={radioGroupItemsStyles({ orientation })}
      >
        <RadioGroupContext.Provider value={{ invalid: isInvalid ?? false, ariaDisabledValues }}>
          {contentChildren}
        </RadioGroupContext.Provider>
      </SdkRadioGroup>
      {renderFieldErrorMessage(errorMessage) ?? errorMessageChild}
    </Field>
  );
}

export function Radio({
  children,
  className,
  size,
  disabled,
  isDisabled,
  value,
  ...props
}: RadioProps) {
  const group = useContext(RadioGroupContext);
  const ariaDisabledValues = group?.ariaDisabledValues;
  const generatedId = useId();
  const controlId = props.id ?? generatedId;
  const labelId = children != null ? `${controlId}-label` : undefined;
  const labelledBy = props['aria-labelledby'] ?? (props['aria-label'] ? undefined : labelId);
  const ariaDisabled = props['aria-disabled'] === true || props['aria-disabled'] === 'true';
  const nativeDisabled = disabled ?? isDisabled;

  useEffect(() => {
    if (!ariaDisabled || !ariaDisabledValues) return;
    ariaDisabledValues.add(value);
    return () => {
      ariaDisabledValues.delete(value);
    };
  }, [ariaDisabled, ariaDisabledValues, value]);

  return (
    <div className={radioStyles({ size, isDisabled: nativeDisabled || ariaDisabled, className })}>
      <SdkRadio
        {...props}
        value={value}
        id={controlId}
        aria-labelledby={labelledBy}
        disabled={nativeDisabled}
        className={(state) =>
          boxStyles({
            size,
            isDisabled: state.disabled || ariaDisabled,
            isInvalid: group?.invalid,
            isSelected: state.checked,
          })
        }
      >
        <RadioIndicator
          aria-hidden
          className={(state) =>
            indicatorStyles({ size, isDisabled: state.disabled || ariaDisabled })
          }
        />
      </SdkRadio>
      {labelId && (
        <label htmlFor={controlId} id={labelId}>
          {children}
        </label>
      )}
    </div>
  );
}
