'use client';

import { Field, FieldControl } from '@ui-sdk/react/field';
import { type ComponentProps, createContext, type ReactNode, useContext } from 'react';
import type { VariantProps } from 'tailwind-variants';
import { Description } from '../FormControl';
import {
  type FieldErrorContent,
  filterFieldChildren,
  type RequirementOption,
  renderFieldErrorMessage,
  renderFieldLabel,
} from '../FormControl/fieldHelpers';
import { tv, twMerge } from '../utils';

const selectStyles = tv({
  base: [
    'w-full appearance-none rounded-8 border border-solid-gray-600 bg-white pl-4 pr-10 text-std-16N-170 text-solid-gray-800',
    'hover:border-black aria-invalid:border-error-1 aria-invalid:hover:border-red-1000',
    'focus:outline-4 focus:outline-black focus:outline-offset-2 focus:ring-2 focus:ring-yellow-300',
    'disabled:border-solid-gray-300 disabled:bg-solid-gray-50 disabled:text-solid-gray-420',
    'aria-disabled:border-solid-gray-300 aria-disabled:bg-solid-gray-50 aria-disabled:text-solid-gray-420',
    'forced-colors:appearance-auto disabled:forced-colors:text-[GrayText] aria-disabled:forced-colors:text-[GrayText]',
  ],
  variants: {
    blockSize: {
      sm: 'h-10 py-2',
      md: 'h-12 py-3',
      lg: 'h-14 py-[calc(11/16*1rem)]',
    },
  },
  defaultVariants: {
    blockSize: 'lg',
  },
});

const selectOuterStyles = tv({
  base: 'relative w-fit',
});

export type SelectBlockSize = 'lg' | 'md' | 'sm';

const SelectFieldContext = createContext<{ required?: boolean } | null>(null);

export interface SelectProps
  extends Omit<ComponentProps<'select'>, 'size'>,
    VariantProps<typeof selectStyles> {
  outerClassName?: string;
  isError?: boolean;
}

export function Select({
  blockSize,
  children,
  className,
  isError,
  onKeyDown,
  onMouseDown,
  outerClassName,
  ...props
}: SelectProps) {
  const field = useContext(SelectFieldContext);
  const ariaDisabled = props['aria-disabled'] === true || props['aria-disabled'] === 'true';
  const control = (
    <select
      {...props}
      required={props.required ?? field?.required}
      aria-invalid={props['aria-invalid'] ?? (isError || undefined)}
      className={selectStyles({ blockSize, className })}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (ariaDisabled && event.key !== 'Tab') event.preventDefault();
      }}
      onMouseDown={(event) => {
        onMouseDown?.(event);
        if (ariaDisabled) event.preventDefault();
      }}
    >
      {children}
    </select>
  );

  return (
    <div className={selectOuterStyles({ className: outerClassName })}>
      {field ? <FieldControl render={control} /> : control}
      <svg
        aria-hidden={true}
        className='pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 fill-none text-solid-gray-900 forced-colors:hidden'
        height='16'
        viewBox='0 0 16 16'
        width='16'
      >
        <path
          d='M13.3344 4.40002L8.00104 9.73336L2.66771 4.40002L1.73438 5.33336L8.00104 11.6L14.2677 5.33336L13.3344 4.40002Z'
          fill='currentColor'
        />
      </svg>
    </div>
  );
}

export function SelectItem(props: ComponentProps<'option'>) {
  return <option {...props} />;
}

export function SelectSection(props: ComponentProps<'optgroup'>) {
  return <optgroup {...props} />;
}

export interface SelectFieldProps extends Omit<ComponentProps<'div'>, 'children'> {
  children?: ReactNode;
  description?: ReactNode;
  errorMessage?: FieldErrorContent;
  isDisabled?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  label?: ReactNode;
  requirement?: RequirementOption;
}

export function SelectField(props: SelectFieldProps) {
  const {
    children,
    className,
    description,
    errorMessage,
    isDisabled,
    isInvalid,
    isRequired,
    label,
    requirement,
    ...rest
  } = props;
  const filteredChildren = filterFieldChildren(children, {
    label: label != null,
    description: description != null,
    errorMessage: errorMessage != null,
  });
  return (
    <Field
      {...rest}
      disabled={isDisabled}
      invalid={isInvalid}
      className={twMerge('flex flex-col gap-2', className)}
    >
      <SelectFieldContext.Provider value={{ required: isRequired }}>
        {renderFieldLabel(label, requirement, isRequired)}
        {description != null ? <Description>{description}</Description> : null}
        {filteredChildren}
        {renderFieldErrorMessage(errorMessage)}
      </SelectFieldContext.Provider>
    </Field>
  );
}

export { selectOuterStyles, selectStyles };
