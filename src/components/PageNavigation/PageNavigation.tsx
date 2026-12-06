'use client';

import {
  Pagination,
  PaginationNext,
  PaginationPrevious,
  type PaginationState,
} from '@ui-sdk/react/pagination';
import { type ComponentProps, useCallback, useLayoutEffect, useRef } from 'react';
import { composeTailwindRenderProps, tv } from '../utils';

type Direction = 'previous' | 'next';
type ArrowSize = 'lg' | 'md' | 'sm' | 'xs';
type CounterFormat = 'fraction' | 'text';

const stepStyles = tv({
  base: [
    'inline-flex shrink-0 cursor-pointer items-center justify-center border border-transparent text-blue-1000',
    'hover:bg-blue-200 active:bg-blue-300 active:text-blue-1200',
    'focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black focus-visible:ring-2 focus-visible:ring-yellow-300',
  ],
  variants: {
    variant: {
      text: 'min-h-12 gap-2 rounded-8 px-3 py-2 text-oln-16B-100 underline underline-offset-4 hover:decoration-2',
      outline:
        'min-h-12 gap-2 rounded-8 border-current bg-white px-4 py-2 text-oln-16B-100 hover:underline hover:underline-offset-4',
      arrow: 'relative rounded-full border-current bg-white hover:ring-1 hover:ring-inset',
    },
    arrowSize: {
      lg: 'size-11 [&_svg]:size-6',
      md: 'size-8 after:absolute after:-inset-full after:m-auto after:size-11',
      sm: 'size-6 after:absolute after:-inset-full after:m-auto after:size-11',
      xs: 'size-5 after:absolute after:-inset-full after:m-auto after:size-11 [&_svg]:size-3',
    },
  },
});

type SdkPaginationProps = ComponentProps<typeof Pagination>;
type PagingProps = Pick<
  SdkPaginationProps,
  | 'aria-label'
  | 'aria-labelledby'
  | 'className'
  | 'defaultPage'
  | 'dir'
  | 'getHref'
  | 'id'
  | 'onPageChange'
  | 'page'
>;

type NavigationStyles =
  | { variant?: 'text' | 'outline'; arrowSize?: never }
  | { variant: 'arrow'; arrowSize?: ArrowSize };

export type PageNavigationProps = PagingProps &
  NavigationStyles & {
    pageCount: number;
    counter?: CounterFormat | false;
    previousLabel?: string;
    nextLabel?: string;
  };

export function PageNavigationArrow({ direction }: { direction: Direction }) {
  return (
    <svg
      aria-hidden='true'
      className={
        direction === 'previous' ? 'shrink-0 rtl:rotate-180' : 'shrink-0 rotate-180 rtl:rotate-0'
      }
      fill='none'
      height='16'
      viewBox='0 0 16 16'
      width='16'
    >
      <path d='m9.5 3-5 5 5 5' stroke='currentColor' strokeWidth='1.5' />
    </svg>
  );
}

export function pageNavigationArrowClassName(size: ArrowSize = 'lg') {
  return stepStyles({ variant: 'arrow', arrowSize: size });
}

export function PageNavigationCounter({
  page,
  pageCount,
  format = 'fraction',
  unit = 'ページ',
}: Pick<PaginationState, 'page' | 'pageCount'> & { format?: CounterFormat; unit?: string }) {
  return (
    <output
      aria-atomic='true'
      className='min-w-12 whitespace-nowrap text-center text-oln-16N-100 text-solid-gray-900 tabular-nums'
    >
      <span aria-hidden='true'>
        {format === 'text' ? `${page}${unit}（全${pageCount}${unit}）` : `${page} / ${pageCount}`}
      </span>
      <span className='sr-only'>
        全{pageCount}
        {unit}中{page}
        {unit}
      </span>
    </output>
  );
}

interface ControlsProps extends Pick<PaginationState, 'page' | 'pageCount'> {
  className: string;
  iconOnly: boolean;
  counter: CounterFormat | false;
  previousLabel: string;
  nextLabel: string;
  takePendingFocus: (page: number) => boolean;
}

function Controls({
  page,
  pageCount,
  className,
  iconOnly,
  counter,
  previousLabel,
  nextLabel,
  takePendingFocus,
}: ControlsProps) {
  const previous = useRef<HTMLAnchorElement>(null);
  const next = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    if (!takePendingFocus(page)) return;

    if (page === 1) next.current?.focus();
    if (page === pageCount) previous.current?.focus();
  }, [page, pageCount, takePendingFocus]);

  return (
    <>
      {page > 1 && (
        <PaginationPrevious
          aria-label={iconOnly ? previousLabel : undefined}
          className={className}
          ref={previous}
        >
          <PageNavigationArrow direction='previous' />
          {!iconOnly && previousLabel}
        </PaginationPrevious>
      )}
      {counter && <PageNavigationCounter format={counter} page={page} pageCount={pageCount} />}
      {page < pageCount && (
        <PaginationNext
          aria-label={iconOnly ? nextLabel : undefined}
          className={className}
          ref={next}
        >
          {!iconOnly && nextLabel}
          <PageNavigationArrow direction='next' />
        </PaginationNext>
      )}
    </>
  );
}

export function PageNavigation({
  pageCount,
  counter = 'fraction',
  variant = 'text',
  arrowSize = 'lg',
  previousLabel = '前のページ',
  nextLabel = '次のページ',
  className,
  onPageChange,
  ...props
}: PageNavigationProps) {
  const navigation = useRef<HTMLElement>(null);
  const focusRequest = useRef<{ page: number; origin: Element } | null>(null);
  const takePendingFocus = useCallback((page: number) => {
    const request = focusRequest.current;
    if (request?.page !== page) return false;
    focusRequest.current = null;
    const document = request.origin.ownerDocument;
    return document.activeElement === request.origin || document.activeElement === document.body;
  }, []);
  if (pageCount < 1 || (pageCount === 1 && !counter)) return null;

  return (
    <Pagination
      aria-label={props['aria-labelledby'] ? undefined : 'ページナビゲーション'}
      {...props}
      className={composeTailwindRenderProps(className, 'flex flex-wrap items-center gap-4')}
      onPageChange={(page, details) => {
        onPageChange?.(page, details);
        const nav = navigation.current;
        const focused = nav?.ownerDocument.activeElement;
        const slot = focused?.getAttribute('data-slot');
        const stepDisappears =
          (page === 1 && slot === 'pagination-previous') ||
          (page === pageCount && slot === 'pagination-next');
        focusRequest.current =
          !props.getHref && !details.canceled && stepDisappears && focused && nav?.contains(focused)
            ? { page, origin: focused }
            : null;
      }}
      pageCount={pageCount}
      ref={navigation}
    >
      {(state) => (
        <Controls
          className={stepStyles({
            variant,
            arrowSize: variant === 'arrow' ? arrowSize : undefined,
          })}
          counter={counter}
          takePendingFocus={takePendingFocus}
          iconOnly={variant === 'arrow'}
          nextLabel={nextLabel}
          page={state.page}
          pageCount={state.pageCount}
          previousLabel={previousLabel}
        />
      )}
    </Pagination>
  );
}
