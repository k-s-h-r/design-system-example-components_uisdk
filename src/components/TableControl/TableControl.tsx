'use client';

import { type ComponentProps, type FormEvent, type ReactNode, useRef } from 'react';
import { Button } from '../Button';
import { Input } from '../InputText';
import { tv } from '../utils';

const controlStyles = tv({
  base: 'flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-solid-gray-800',
});
const actionStyles = tv({ base: 'flex flex-wrap items-center gap-2' });
const searchStyles = tv({
  base: 'flex flex-wrap items-center gap-x-3 gap-y-2 text-solid-gray-800',
});
const pageSizeStyles = tv({
  base: 'flex min-w-0 flex-wrap items-center gap-x-3 text-std-16N-170 text-solid-gray-800',
});

export interface TableControlProps extends ComponentProps<'div'> {
  actions?: ReactNode;
}

export function TableControl({ actions, children, className, ...props }: TableControlProps) {
  return (
    <div {...props} className={controlStyles({ className })}>
      {children}
      {actions && <div className={actionStyles()}>{actions}</div>}
    </div>
  );
}

export interface TableControlSearchProps extends Omit<
  ComponentProps<'form'>,
  'children' | 'onReset' | 'onSubmit'
> {
  label?: string;
  onSearch: (query: string) => void;
  resultCount?: number;
}

export function TableControlSearch({
  className,
  label = 'キーワード',
  onSearch,
  resultCount,
  ...props
}: TableControlSearchProps) {
  const input = useRef<HTMLInputElement>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = input.current?.value.trim() ?? '';
    onSearch(query);
  }

  return (
    <form
      {...props}
      className={searchStyles({ className })}
      onReset={() => {
        onSearch('');
        input.current?.focus();
      }}
      onSubmit={submit}
      role={props.role ?? 'search'}
    >
      <div className='flex max-w-full items-center gap-2'>
        <div className='relative min-w-0'>
          <svg
            aria-hidden='true'
            className='pointer-events-none absolute start-3 top-1/2 size-5 -translate-y-1/2'
            fill='none'
            viewBox='0 0 24 24'
          >
            <circle cx='10' cy='10' r='6' stroke='currentColor' strokeWidth='1.5' />
            <path d='m14.5 14.5 5 5' stroke='currentColor' strokeWidth='1.5' />
          </svg>
          <Input
            aria-label={label}
            className='w-full ps-10'
            name='q'
            ref={input}
            size='md'
            type='search'
          />
        </div>
        <Button className='min-w-fit shrink-0' type='submit'>
          検索
        </Button>
      </div>
      {resultCount !== undefined && <output className='whitespace-nowrap'>{resultCount} 件</output>}
      <Button className='min-w-fit px-2' type='reset' variant='tertiary'>
        リセット
      </Button>
    </form>
  );
}

export interface TableControlPageSizeProps extends Omit<ComponentProps<'fieldset'>, 'children'> {
  options: readonly number[];
  value: number;
  onValueChange: (value: number) => void;
}

export function TableControlPageSize({
  className,
  options,
  value,
  onValueChange,
  ...props
}: TableControlPageSizeProps) {
  return (
    <fieldset {...props} className={pageSizeStyles({ className })}>
      <legend className='sr-only'>表示件数</legend>
      <span aria-hidden='true'>表示件数</span>
      <div className='flex flex-wrap gap-1'>
        {options.map((size) => (
          <Button
            aria-pressed={size === value}
            className='min-w-fit px-2 aria-pressed:font-bold aria-pressed:text-solid-gray-800 aria-pressed:no-underline'
            key={size}
            onClick={() => onValueChange(size)}
            type='button'
            variant='tertiary'
          >
            {size}件
          </Button>
        ))}
      </div>
    </fieldset>
  );
}
