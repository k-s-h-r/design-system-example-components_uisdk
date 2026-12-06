'use client';

import {
  Autocomplete,
  AutocompleteClear,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteItemText,
  AutocompleteLabel,
  AutocompleteList,
} from '@ui-sdk/react/autocomplete';
import {
  Combobox as SdkCombobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxItemText,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
} from '@ui-sdk/react/combobox';
import { useId, useRef, useState } from 'react';
import { inputStyles } from '../InputText/InputText';
import { tv } from '../utils';

const styles = tv({
  slots: {
    field: 'grid w-full max-w-md gap-2 text-solid-gray-800',
    label: 'text-std-16B-170',
    inputGroup: 'relative',
    icon: 'pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2',
    input: 'w-full pr-12 pl-10',
    clear:
      'absolute top-1/2 right-1 inline-grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-4 hover:bg-solid-gray-100 focus-visible:bg-yellow-300 focus-visible:outline-2 focus-visible:outline-black',
    trigger:
      'flex min-h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-8 border border-solid-gray-600 bg-white px-4 py-2 text-start text-std-16N-170 hover:border-black focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black focus-visible:ring-2 focus-visible:ring-yellow-300',
    content:
      'w-(--anchor-width) max-w-(--available-width) min-w-0 max-h-[min(24rem,var(--available-height))] overflow-auto rounded-8 border border-solid-gray-600 bg-white p-2 text-solid-gray-800 shadow-lg',
    option:
      'flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-4 px-2 py-1 text-std-16N-170 data-highlighted:bg-blue-100 data-highlighted:outline-2 data-highlighted:-outline-offset-2 data-highlighted:outline-black data-selected:text-blue-900 [&_mark]:bg-light-blue-200 [&_mark]:text-inherit',
    empty: 'px-2 py-3 text-std-16N-170',
  },
});

export interface ComboboxOption {
  value: string;
  label: string;
  keywords?: readonly string[];
}

interface ComboboxCommonProps {
  label: string;
  name?: string;
  placeholder?: string;
  className?: string;
}

export type ComboboxProps = ComboboxCommonProps &
  (
    | {
        mode?: 'selection';
        options: readonly ComboboxOption[];
        value?: string | null;
        defaultValue?: string | null;
        onValueChange?: (value: string | null) => void;
      }
    | {
        mode: 'input';
        options: readonly string[];
        value?: string;
        defaultValue?: string;
        onValueChange?: (value: string) => void;
      }
  );

function resultsAnnouncement(change: { type: string; count?: number }) {
  return change.type === 'results' ? `候補は${change.count}件です` : null;
}

function focusPopupInput(input: HTMLInputElement | null) {
  if (input) queueMicrotask(() => input.isConnected && input.focus());
}

function SearchIcon({ className }: { className: string }) {
  return (
    <svg
      aria-hidden='true'
      className={className}
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
    >
      <circle cx='10.5' cy='10.5' r='6.5' />
      <path d='m15.5 15.5 5 5' />
    </svg>
  );
}

type SelectionProps = Extract<ComboboxProps, { mode?: 'selection' }>;
type InputProps = Extract<ComboboxProps, { mode: 'input' }>;

function SelectionCombobox({
  className,
  label,
  name,
  placeholder = '選択してください',
  options,
  value,
  defaultValue,
  onValueChange,
}: SelectionProps) {
  const id = useId();
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const returnFocus = useRef(false);
  const [query, setQuery] = useState('');
  const css = styles();

  return (
    <SdkCombobox<string>
      name={name}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      announcement={resultsAnnouncement}
      itemToLabel={(selected) =>
        options.find((option) => option.value === selected)?.label ?? selected
      }
      query={query}
      onQueryChange={setQuery}
      onOpenChange={(open, details) => {
        if (open) setQuery('');
        returnFocus.current =
          !open && (details.reason === 'item-press' || details.reason === 'escape-key');
      }}
      onOpenChangeComplete={(open) => {
        if (!open && returnFocus.current) anchor?.focus();
      }}
    >
      <div className={css.field({ className })}>
        <span id={`${id}-label`} className={css.label()}>
          {label}
        </span>
        <ComboboxTrigger
          ref={setAnchor}
          aria-labelledby={`${id}-label ${id}-value`}
          className={css.trigger()}
        >
          <span id={`${id}-value`}>
            <ComboboxValue>{({ label: selected }) => selected || placeholder}</ComboboxValue>
          </span>
          <svg
            aria-hidden='true'
            className='size-5 shrink-0'
            viewBox='0 0 20 20'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
          >
            <path d='m5 8 5 5 5-5' />
          </svg>
        </ComboboxTrigger>
      </div>
      <ComboboxContent anchor={anchor} sideOffset={4} className={css.content()}>
        <div className={css.inputGroup({ className: 'm-1 mb-2' })}>
          <SearchIcon className={css.icon()} />
          <ComboboxInput
            ref={focusPopupInput}
            aria-label={`${label}の候補を絞り込む`}
            placeholder='絞り込む'
            className={inputStyles({ size: 'md', className: css.input({ className: 'pr-3' }) })}
          />
        </div>
        <ComboboxEmpty className={css.empty()}>該当する候補がありません。</ComboboxEmpty>
        <ComboboxList aria-labelledby={`${id}-label`}>
          {options.map((option) => (
            <ComboboxItem
              key={option.value}
              value={option.value}
              label={option.label}
              keywords={option.keywords ? [...option.keywords] : undefined}
              className={css.option()}
            >
              <ComboboxItemText>{option.label}</ComboboxItemText>
              <ComboboxItemIndicator aria-hidden='true'>✓</ComboboxItemIndicator>
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </SdkCombobox>
  );
}

function InputCombobox({
  className,
  label,
  name,
  placeholder,
  options,
  value,
  defaultValue,
  onValueChange,
}: InputProps) {
  const css = styles();

  return (
    <Autocomplete
      name={name}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      announcement={resultsAnnouncement}
    >
      <div className={css.field({ className })}>
        <AutocompleteLabel className={css.label()}>{label}</AutocompleteLabel>
        <div className={css.inputGroup()}>
          <SearchIcon className={css.icon()} />
          <AutocompleteInput
            placeholder={placeholder}
            className={inputStyles({ size: 'md', className: css.input() })}
          />
          <AutocompleteClear aria-label='入力をクリア' className={css.clear()}>
            <svg
              aria-hidden='true'
              className='size-4'
              viewBox='0 0 16 16'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
            >
              <path d='m4 4 8 8m0-8-8 8' />
            </svg>
          </AutocompleteClear>
        </div>
      </div>
      <AutocompleteContent sideOffset={4} className={css.content()}>
        <AutocompleteEmpty className={css.empty()}>該当する候補がありません。</AutocompleteEmpty>
        <AutocompleteList>
          {options.map((option) => (
            <AutocompleteItem key={option} value={option} className={css.option()}>
              <AutocompleteItemText>{option}</AutocompleteItemText>
            </AutocompleteItem>
          ))}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  );
}

export function Combobox(props: ComboboxProps) {
  return props.mode === 'input' ? <InputCombobox {...props} /> : <SelectionCombobox {...props} />;
}
