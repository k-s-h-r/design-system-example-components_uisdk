'use client';

import { Textarea as SdkControl } from '@ui-sdk/react/textarea';
import type { ComponentProps } from 'react';
import { useTextControl } from '../FormControl/TextField';
import { tv } from '../utils';

const inputStyles = tv({
  base: [
    'rounded-8 border border-solid-gray-600 bg-white text-std-16N-170 text-solid-gray-800',
    'block max-w-full p-4',
    'min-h-[calc(3lh+2rem+2px)] max-h-[calc(10lh+2rem+2px)] [field-sizing:content]',
    'hover:[&:read-write]:border-black read-only:border-dashed',
    'aria-invalid:border-error-1 aria-invalid:hover:[&:read-write]:border-red-1000',
    'focus:outline-4 focus:outline-black focus:outline-offset-2 focus:ring-2 focus:ring-yellow-300',
    'disabled:border-solid-gray-300 disabled:bg-solid-gray-50 disabled:text-solid-gray-420',
    'aria-disabled:border-solid-gray-300 aria-disabled:border-solid aria-disabled:bg-solid-gray-50 aria-disabled:text-solid-gray-420',
    'disabled:forced-colors:border-[GrayText] disabled:forced-colors:text-[GrayText]',
    'aria-disabled:forced-colors:border-[GrayText] aria-disabled:forced-colors:text-[GrayText]',
  ],
});

export type TextAreaProps = ComponentProps<typeof SdkControl> & { isError?: boolean };

export function TextArea({ className, isError, ...props }: TextAreaProps) {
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
          className: typeof className === 'function' ? className(state) : className,
        })
      }
    />
  );
}

export { inputStyles, TextArea as Textarea };
