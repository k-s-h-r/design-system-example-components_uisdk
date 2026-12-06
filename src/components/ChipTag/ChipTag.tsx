'use client';

import { Button as SdkButton } from '@ui-sdk/react/button';
import type { ComponentProps, ReactNode } from 'react';
import { tv } from '../utils';

const chipTag = tv({
  base: [
    'inline-flex max-w-full min-h-8 cursor-pointer items-center gap-1 rounded-full border border-blue-900 bg-blue-50 px-3 py-1 text-left text-oln-16N-100 text-blue-900',
    'hover:bg-blue-100 hover:underline active:bg-blue-200',
    'focus-visible:bg-yellow-300 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black focus-visible:ring-2 focus-visible:ring-yellow-300',
  ],
});

export interface ChipTagProps extends Omit<
  ComponentProps<'button'>,
  'children' | 'type' | 'onClick' | 'aria-label'
> {
  label: string;
  icon?: ReactNode;
  onRemove: NonNullable<ComponentProps<'button'>['onClick']>;
}

export function ChipTag({ label, icon, onRemove, className, ...props }: ChipTagProps) {
  return (
    <SdkButton
      {...props}
      type='button'
      aria-label={`${label}を削除`}
      onClick={onRemove}
      className={chipTag({ className })}
    >
      {icon && (
        <span aria-hidden='true' className='inline-flex shrink-0'>
          {icon}
        </span>
      )}
      <span className='wrap-anywhere'>{label}</span>
      <svg
        aria-hidden='true'
        className='size-4 shrink-0'
        viewBox='0 0 16 16'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
      >
        <path d='m4 4 8 8m0-8-8 8' />
      </svg>
    </SdkButton>
  );
}
