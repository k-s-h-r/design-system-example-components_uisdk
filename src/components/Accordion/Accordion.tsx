'use client';

import {
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
  Accordion as SdkAccordion,
} from '@ui-sdk/react/accordion';
import type React from 'react';
import { NativeLink, type NativeLinkProps } from '../Link/NativeLink';
import { composeTailwindRenderProps, tv } from '../utils';

const accordion = tv({
  base: [
    'group/accordion border-b border-solid-gray-420',
    '[--icon-size:calc(20*var(--px-to-rem))] desktop:[--icon-size:calc(32*var(--px-to-rem))]',
  ],
});

const accordionSummary = tv({
  base: [
    'focus-visible:outline-4 focus-visible:outline-black focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-yellow-300',
    'group/summary relative block w-full cursor-default',
    'py-2 pl-[calc(var(--icon-size)+(--spacing(3)))] pr-2 text-left',
    'desktop:py-3.5 desktop:pl-[calc(var(--icon-size)+(--spacing(5)))] desktop:pr-4',
    'hover:bg-solid-gray-50',
    'focus-visible:rounded-4 focus-visible:bg-yellow-300',
    'data-disabled:hover:bg-transparent data-disabled:text-solid-gray-400',
    'aria-disabled:hover:bg-transparent aria-disabled:text-solid-gray-400 aria-disabled:pointer-events-none',
  ],
  variants: {},
});

const accordionIconContainer = tv({
  base: [
    'absolute top-2 left-0.5 mt-[calc((1lh-var(--icon-size))/2)] inline-flex size-[var(--icon-size)] items-center justify-center rounded-full border border-current bg-white text-blue-1000',
    'desktop:top-3.5 desktop:left-1.5',
    'group-hover/summary:outline group-hover/summary:outline-2 group-hover/summary:outline-current',
  ],
  variants: {
    isExpanded: {
      true: 'rotate-180',
    },
    isDisabled: {
      true: 'text-solid-gray-400',
    },
  },
});

const accordionDefaultIcon = tv({
  base: 'pointer-events-none mt-0.5 size-4 desktop:size-auto',
});

const accordionContent = tv({
  base: [
    'pl-[calc(var(--icon-size)+(12*var(--px-to-rem)))] pr-2 py-4',
    'desktop:pl-[calc(var(--icon-size)+(20*var(--px-to-rem)))] desktop:pr-4 desktop:py-6',
  ],
});

const accordionBackLink = tv({
  base: [
    'focus-visible:outline-4 focus-visible:outline-black focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-yellow-300',
    'flex w-fit items-start gap-1.5 rounded',
    'text-blue-1000 underline underline-offset-[calc(3*var(--px-to-rem))]',
    'hover:text-blue-1000 hover:decoration-[calc(3*var(--px-to-rem))]',
    'active:text-orange-800 active:decoration-1',
    'focus-visible:bg-yellow-300 focus-visible:text-blue-1000',
  ],
});

const accordionBackLinkIcon = tv({
  base: 'mt-[calc((1lh-24px)/2)] shrink-0',
});

export interface AccordionGroupProps extends React.ComponentProps<typeof SdkAccordion> {
  allowsMultipleExpanded?: boolean;
  defaultExpandedKeys?: Iterable<string>;
  expandedKeys?: Iterable<string>;
  onExpandedChange?: (keys: Set<string>) => void;
  isDisabled?: boolean;
}

export function AccordionGroup({
  allowsMultipleExpanded,
  defaultExpandedKeys,
  expandedKeys,
  onExpandedChange,
  isDisabled,
  ...props
}: AccordionGroupProps) {
  return (
    <SdkAccordion
      {...props}
      disabled={props.disabled ?? isDisabled}
      multiple={props.multiple ?? allowsMultipleExpanded}
      value={props.value ?? (expandedKeys == null ? undefined : Array.from(expandedKeys))}
      defaultValue={
        props.defaultValue ??
        (defaultExpandedKeys == null ? undefined : Array.from(defaultExpandedKeys))
      }
      onValueChange={(value, details) => {
        props.onValueChange?.(value, details);
        if (!details.canceled) onExpandedChange?.(new Set(value));
      }}
    />
  );
}

export interface AccordionProps extends React.ComponentProps<typeof AccordionItem> {
  isDisabled?: boolean;
}

export function Accordion({ className, id, value, isDisabled, ...props }: AccordionProps) {
  return (
    <AccordionItem
      {...props}
      value={value ?? id}
      id={id}
      disabled={props.disabled ?? isDisabled}
      className={composeTailwindRenderProps(className, accordion())}
    />
  );
}

export interface AccordionDefaultIconProps extends React.ComponentProps<'svg'> {
  isExpanded?: boolean;
  isDisabled?: boolean;
}

export function AccordionDefaultIcon(props: AccordionDefaultIconProps) {
  const { className, isExpanded: _isExpanded, isDisabled: _isDisabled, ...rest } = props;

  return (
    <svg
      aria-hidden={true}
      className={accordionDefaultIcon({ className })}
      width='20'
      height='20'
      viewBox='0 0 20 20'
      fill='none'
      {...rest}
    >
      <g>
        <path
          d='M16.668 5.5L10.0013 12.1667L3.33464 5.5L2.16797 6.66667L10.0013 14.5L17.8346 6.66667L16.668 5.5Z'
          fill='currentColor'
        />
      </g>
    </svg>
  );
}

export interface AccordionIconRenderProps {
  defaultIcon: React.ReactNode;
  defaultIconProps: AccordionDefaultIconProps;
  isExpanded: boolean;
  isDisabled: boolean;
}

export type AccordionSummaryProps = React.ComponentProps<typeof AccordionTrigger> & {
  icon?: React.ReactNode | ((props: AccordionIconRenderProps) => React.ReactNode);
  isDisabled?: boolean;
};

export function AccordionSummary({
  children,
  className,
  icon,
  isDisabled,
  ...props
}: AccordionSummaryProps) {
  const trigger = (
    <AccordionTrigger
      {...props}
      disabled={props.disabled ?? isDisabled}
      className={composeTailwindRenderProps(className, accordionSummary())}
    >
      {(state) => {
        const defaultIconProps = { isExpanded: state.open, isDisabled: state.disabled };
        const defaultIcon = (
          <span className={accordionIconContainer(defaultIconProps)}>
            <AccordionDefaultIcon {...defaultIconProps} />
          </span>
        );

        return (
          <>
            {typeof icon === 'function'
              ? icon({ defaultIcon, defaultIconProps, ...defaultIconProps })
              : (icon ?? defaultIcon)}
            {typeof children === 'function' ? children(state) : children}
          </>
        );
      }}
    </AccordionTrigger>
  );
  return <AccordionHeader>{trigger}</AccordionHeader>;
}

export interface AccordionContentProps
  extends Omit<React.ComponentProps<typeof AccordionPanel>, 'className'> {
  panelClassName?: React.ComponentProps<typeof AccordionPanel>['className'];
  className?: string;
}

export function AccordionContent({
  children,
  className,
  panelClassName,
  ...props
}: AccordionContentProps) {
  return (
    <AccordionPanel
      {...props}
      className={composeTailwindRenderProps(
        panelClassName,
        'h-(--accordion-panel-height) overflow-clip motion-safe:transition-[height]',
      )}
    >
      {(state) => (
        <div className={accordionContent({ className })}>
          {typeof children === 'function' ? children(state) : children}
        </div>
      )}
    </AccordionPanel>
  );
}

export interface AccordionBackLinkProps extends NativeLinkProps {}

export function AccordionBackLink(props: AccordionBackLinkProps) {
  const { className, children, href, ...rest } = props;

  return (
    <NativeLink className={accordionBackLink({ className })} href={href} {...rest}>
      <svg
        aria-hidden={true}
        className={accordionBackLinkIcon()}
        width='24'
        height='24'
        viewBox='0 0 24 24'
        fill='none'
      >
        <g>
          <path
            d='M5 7L7 7L7 14.1C7 15.15 7.33333 16.0625 8 16.8375C8.66667 17.6125 9.5 18 10.5 18C11.5 18 12.3333 17.6125 13 16.8375C13.6667 16.0625 14 15.15 14 14.1L14 7.8L11.4 10.4L10 9L15 4L20 9L18.6 10.4L16 7.8V14.1C16 15.7167 15.475 17.1042 14.425 18.2625C13.375 19.4208 12.0667 20 10.5 20C8.93333 20 7.625 19.4208 6.575 18.2625C5.525 17.1042 5 15.7167 5 14.1L5 7Z'
            fill='currentColor'
          />
        </g>
      </svg>
      {children}
    </NativeLink>
  );
}
