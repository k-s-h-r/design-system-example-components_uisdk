import { FieldDescription } from '@ui-sdk/react/field';
import type { ComponentProps } from 'react';
import { composeTailwindRenderProps } from '../utils';

export function Description({ className, ...props }: ComponentProps<typeof FieldDescription>) {
  return (
    <FieldDescription
      {...props}
      className={composeTailwindRenderProps(className, 'text-std-16N-170 text-solid-gray-600')}
    />
  );
}
