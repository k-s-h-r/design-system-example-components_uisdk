import { InputGroup } from '@ui-sdk/react/input';
import type { ComponentProps } from 'react';
import { composeTailwindRenderProps } from '../utils';

export type FieldGroupProps = ComponentProps<typeof InputGroup>;

export function FieldGroup({ className, ...props }: FieldGroupProps) {
  return (
    <InputGroup
      {...props}
      className={composeTailwindRenderProps(
        className,
        'group flex h-9 items-center border-solid-gray-900 bg-white focus-within:border-focus-yellow data-invalid:border-error-1 data-disabled:border-solid-gray-200',
      )}
    />
  );
}
