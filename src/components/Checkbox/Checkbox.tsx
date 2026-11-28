'use client';

import { CheckboxIndicator, Checkbox as SdkCheckbox } from '@ui-sdk/react/checkbox';
import { type ComponentProps, type ReactNode, useId } from 'react';
import type { VariantProps } from 'tailwind-variants';
import { tv, twMerge } from '../utils';

const Check = (props: { className: string }) => (
  <svg
    aria-hidden={true}
    className={twMerge('fill-current', props.className)}
    width='17'
    height='17'
    viewBox='0 0 17 17'
    fill='none'
  >
    <path
      d='M6.9 12.35L13.625 5.62495L12.575 4.57495L6.9 10.25L4.05 7.39995L3 8.44995L6.9 12.35Z'
      fill='currentColor'
    />
  </svg>
);
const Indeterminate = (props: { className: string }) => (
  <svg
    aria-hidden={true}
    className={twMerge('fill-current', props.className)}
    width='23'
    height='23'
    viewBox='0 0 23 23'
  >
    <path d='M5.07324 12.5147H17.9262V10.4854H5.07324V12.5147Z'></path>
  </svg>
);

const checkboxStyles = tv({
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
    'box-content shrink-0 rounded-[calc(2/18*100%)] border-solid',
    'inline-flex items-center justify-center transition',
    'group-data-invalid/choice-field:border-error-1 group-data-invalid/choice-field:aria-checked:border-error-1',
    'focus-visible:outline-4 focus-visible:outline-black focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-yellow-300',
    'forced-colors:border-[ButtonText] forced-colors:aria-checked:border-[Highlight] forced-colors:aria-checked:bg-[Highlight] forced-colors:aria-disabled:border-[GrayText] forced-colors:disabled:border-[GrayText]',
    // hover時のoutline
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
        'bg-(--color) border-(--color)',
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
    isAriaDisabled: {
      true: [
        '[--color:theme(colors.solid-gray.300)]',
        'group-hover:[--color:theme(colors.solid-gray.300)]',
      ],
    },
  },
  defaultVariants: {
    size: 'sm',
  },
});

const iconStyles = tv({
  base: 'size-full pointer-events-none text-white group-disabled:text-solid-gray-50',
  variants: {},
});

export interface CheckboxProps
  extends Omit<ComponentProps<typeof SdkCheckbox>, 'className' | 'children'>,
    VariantProps<typeof checkboxStyles> {
  className?: string;
  children?: ReactNode;
  isSelected?: boolean;
  defaultSelected?: boolean;
  isIndeterminate?: boolean;
  isReadOnly?: boolean;
  onChange?: (selected: boolean) => void;
}

export function Checkbox({
  children,
  className,
  size,
  disabled,
  isDisabled,
  isInvalid,
  isReadOnly,
  readOnly,
  checked,
  defaultChecked,
  isSelected,
  defaultSelected,
  isIndeterminate,
  onChange,
  onCheckedChange,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const controlId = props.id ?? generatedId;
  const labelId = children != null ? `${controlId}-label` : undefined;
  const labelledBy = props['aria-labelledby'] ?? (props['aria-label'] ? undefined : labelId);
  const ariaDisabled = props['aria-disabled'] === true || props['aria-disabled'] === 'true';
  const nativeDisabled = disabled ?? isDisabled;
  return (
    <div
      className={checkboxStyles({
        size,
        isDisabled: nativeDisabled || ariaDisabled,
        isInvalid,
        className,
      })}
    >
      <SdkCheckbox
        {...props}
        id={controlId}
        aria-labelledby={labelledBy}
        aria-invalid={props['aria-invalid'] ?? isInvalid}
        disabled={nativeDisabled}
        readOnly={ariaDisabled || (readOnly ?? isReadOnly)}
        checked={checked ?? (isIndeterminate ? 'indeterminate' : isSelected)}
        defaultChecked={defaultChecked ?? defaultSelected}
        onCheckedChange={(checked, details) => {
          onCheckedChange?.(checked, details);
          if (!details.canceled) onChange?.(checked === true);
        }}
        className={(state) =>
          boxStyles({
            size,
            isInvalid,
            isDisabled: state.disabled,
            isAriaDisabled: ariaDisabled,
            isSelected: state.checked || state.indeterminate,
          })
        }
      >
        <CheckboxIndicator className='inline-flex size-full' aria-hidden>
          {(state) =>
            state.indeterminate ? (
              <Indeterminate className={iconStyles()} />
            ) : (
              <Check className={iconStyles()} />
            )
          }
        </CheckboxIndicator>
      </SdkCheckbox>
      {labelId && (
        <label htmlFor={controlId} id={labelId}>
          {children}
        </label>
      )}
    </div>
  );
}
