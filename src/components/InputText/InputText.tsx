'use client';

import { Input as SdkControl } from '@ui-sdk/react/input';
import type { ComponentProps } from 'react';
import type { VariantProps } from 'tailwind-variants';
import { useTextControl } from '../FormControl/TextField';
import { tv } from '../utils';

const inputStyles = tv({
  base: [
    'rounded-8 border border-solid-gray-600 bg-white text-std-16N-170 text-solid-gray-800',
    'max-w-full min-w-0 flex-1',
    'hover:[&:read-write]:border-black read-only:border-dashed',
    'aria-invalid:border-error-1 aria-invalid:hover:[&:read-write]:border-red-1000',
    'focus:outline-4 focus:outline-black focus:outline-offset-2 focus:ring-2 focus:ring-yellow-300',
    'disabled:border-solid-gray-300 disabled:bg-solid-gray-50 disabled:text-solid-gray-420',
    'aria-disabled:border-solid-gray-300 aria-disabled:border-solid aria-disabled:bg-solid-gray-50 aria-disabled:text-solid-gray-420',
    'disabled:forced-colors:border-[GrayText] disabled:forced-colors:text-[GrayText]',
    'aria-disabled:forced-colors:border-[GrayText] aria-disabled:forced-colors:text-[GrayText]',
  ],
  variants: {
    size: {
      sm: 'h-10 px-4 py-2',
      md: 'h-12 px-4 py-3',
      lg: 'h-14 px-4 py-4',
    },
  },
  defaultVariants: { size: 'lg' },
});

export type InputProps = Omit<ComponentProps<typeof SdkControl>, 'size'> &
  VariantProps<typeof inputStyles> & {
    isError?: boolean;
    blockSize?: VariantProps<typeof inputStyles>['size'];
  };

export function InputText({ className, isError, size, blockSize, ...props }: InputProps) {
  const context = useTextControl();
  const isAriaDisabled = props['aria-disabled'] === true || props['aria-disabled'] === 'true';

  return (
    <SdkControl
      {...context}
      {...props}
      aria-invalid={props['aria-invalid'] ?? (isError || undefined)}
      readOnly={isAriaDisabled || (props.readOnly ?? context.readOnly)}
      className={(state) =>
        inputStyles({
          size: size ?? blockSize,
          className: typeof className === 'function' ? className(state) : className,
        })
      }
    />
  );
}

export { InputText as Input, inputStyles };
