import type { ComponentProps } from 'react';
import { twMerge } from '../utils';

export type MegaMenuProps = ComponentProps<'div'>;

export function MegaMenu({ className, ...props }: MegaMenuProps) {
  return (
    <div
      className={twMerge('w-3xl max-w-full bg-white p-6 text-solid-gray-900 md:p-8', className)}
      {...props}
    />
  );
}
