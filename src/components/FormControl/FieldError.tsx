import { FieldError as SdkFieldError } from '@ui-sdk/react/field';
import type { ComponentProps } from 'react';
import { composeTailwindRenderProps } from '../utils';

export function FieldError({ className, ...props }: ComponentProps<typeof SdkFieldError>) {
  return (
    <SdkFieldError
      {...props}
      className={composeTailwindRenderProps(className, 'text-dns-16N-130 text-error-1')}
    />
  );
}
