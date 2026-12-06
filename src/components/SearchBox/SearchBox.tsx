'use client';

import { Button as SdkButton } from '@ui-sdk/react/button';
import { InputClear, InputGroup, createInputController } from '@ui-sdk/react/input';
import { type ComponentProps, type ReactNode, useId, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '../Button';
import { Disclosure, DisclosurePanel, DisclosureSummary } from '../Disclosure';
import { InputText } from '../InputText';
import { tv } from '../utils';

const styles = tv({
  slots: {
    form: 'grid gap-3',
    label: 'text-std-16B-170',
    row: 'flex flex-wrap items-end gap-2',
    group: 'relative min-w-40 flex-1',
    icon: 'pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2',
    input: 'w-full pr-12 pl-10 [&::-webkit-search-cancel-button]:hidden',
    clear:
      'absolute top-1/2 right-1 inline-grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-4 hover:bg-solid-gray-100 focus-visible:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-black',
    shortcuts: 'flex flex-wrap items-center gap-2 text-std-16N-170',
  },
});

export interface SearchBoxProps extends Omit<ComponentProps<'form'>, 'children' | 'role'> {
  label: string;
  name?: string;
  defaultQuery?: string;
  placeholder?: string;
  submitLabel?: string;
  scope?: ReactNode;
  advancedFilters?: ReactNode;
  keywords?: readonly string[];
}

export function SearchBox({
  ref,
  className,
  label,
  name = 'q',
  defaultQuery = '',
  placeholder,
  submitLabel = '検索',
  scope,
  advancedFilters,
  keywords = [],
  ...props
}: SearchBoxProps) {
  const id = useId();
  const [controller] = useState(createInputController);
  const submitButton = useRef<HTMLButtonElement>(null);
  const css = styles();

  function searchKeyword(keyword: string) {
    flushSync(() => controller.setValue(keyword));
    const button = submitButton.current;
    if (button) button.form?.requestSubmit(button);
  }

  return (
    <search aria-labelledby={`${id}-label`}>
      <form {...props} ref={ref} className={css.form({ className })}>
        <label id={`${id}-label`} htmlFor={id} className={css.label()}>
          {label}
        </label>
        <div className={css.row()}>
          {scope}
          <InputGroup className={css.group()}>
            <svg
              aria-hidden='true'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              className={css.icon()}
            >
              <circle cx='10.5' cy='10.5' r='6.5' />
              <path d='m15.5 15.5 5 5' />
            </svg>
            <InputText
              id={id}
              type='search'
              size='md'
              name={name}
              controller={controller}
              defaultValue={defaultQuery}
              placeholder={placeholder}
              className={css.input()}
            />
            <InputClear aria-label='検索語をクリア' className={css.clear()}>
              <svg
                aria-hidden='true'
                width='16'
                height='16'
                viewBox='0 0 16 16'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
              >
                <path d='m4 4 8 8m0-8-8 8' />
              </svg>
            </InputClear>
          </InputGroup>
          <Button type='submit' ref={submitButton}>
            {submitLabel}
          </Button>
        </div>
        {advancedFilters && (
          <Disclosure>
            <DisclosureSummary>詳細検索</DisclosureSummary>
            <DisclosurePanel keepMounted className='p-3'>
              {advancedFilters}
            </DisclosurePanel>
          </Disclosure>
        )}
        {keywords.length > 0 && (
          <div className={css.shortcuts()}>
            <span>よくある検索</span>
            {keywords.map((keyword) => (
              <SdkButton
                key={keyword}
                type='button'
                onClick={() => searchKeyword(keyword)}
                className='min-h-11 cursor-pointer rounded-full border border-blue-900 bg-white px-3 text-blue-900 hover:bg-blue-50 hover:underline focus-visible:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-black'
              >
                {keyword}
              </SdkButton>
            ))}
          </div>
        )}
      </form>
    </search>
  );
}
