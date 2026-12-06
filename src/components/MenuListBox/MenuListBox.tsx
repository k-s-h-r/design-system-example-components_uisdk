'use client';

import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverTrigger,
  type PopoverProps,
} from '@ui-sdk/react/popover';
import { useId, type ReactNode } from 'react';
import { twMerge } from '../utils';

export type MenuListBoxProps = Pick<PopoverProps, 'open' | 'defaultOpen' | 'onOpenChange'> & {
  label: ReactNode;
  children: ReactNode;
  align?: 'start' | 'end';
  triggerClassName?: string;
  className?: string;
};

export { PopoverClose as MenuListBoxClose };

export function MenuListBox({
  label,
  children,
  align = 'start',
  triggerClassName,
  className,
  ...props
}: MenuListBoxProps) {
  const labelId = useId();
  return (
    <Popover {...props}>
      <PopoverTrigger
        className={twMerge(
          'group inline-flex min-h-11 items-center gap-2 rounded-4 px-3 py-2 text-dns-16B-130 text-solid-gray-900',
          'border border-solid-gray-420 bg-white hover:bg-solid-gray-50 hover:underline active:bg-solid-gray-100 data-open:bg-solid-gray-100',
          'focus-visible:bg-yellow-300 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black',
          triggerClassName,
        )}
      >
        <span id={labelId}>{label}</span>
        <svg
          aria-hidden='true'
          width='16'
          height='16'
          viewBox='0 0 16 16'
          className='shrink-0 group-data-open:rotate-180'
        >
          <path d='M3 6l5 5 5-5' fill='none' stroke='currentColor' strokeWidth='1.5' />
        </svg>
      </PopoverTrigger>
      <PopoverContent
        aria-labelledby={labelId}
        align={align}
        sideOffset={4}
        collisionPadding={8}
        className={twMerge(
          'z-50 min-w-48 max-w-(--available-width) max-h-(--available-height) overflow-auto rounded-8 border border-solid-gray-420 bg-white py-2 shadow-1',
          className,
        )}
      >
        {children}
      </PopoverContent>
    </Popover>
  );
}
