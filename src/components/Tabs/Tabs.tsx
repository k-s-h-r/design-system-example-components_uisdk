'use client';

import {
  Tabs as SDKTabs,
  TabsList as SDKTabsList,
  TabsPanel as SDKTabsPanel,
  TabsTab as SDKTabsTab,
} from '@ui-sdk/react/tabs';
import type { ComponentProps } from 'react';
import { composeTailwindRenderProps, tv } from '../utils';

const tabs = tv({
  base: 'isolate flex min-w-0 flex-col text-std-16N-170 text-solid-gray-800 wrap-anywhere data-[orientation=vertical]:flex-row',
});

const tabsList = tv({
  base: [
    'relative z-0 flex ps-px pt-px after:grow after:border-solid-gray-420',
    'data-[orientation=horizontal]:flex-wrap data-[orientation=horizontal]:after:-ms-px data-[orientation=horizontal]:after:w-px data-[orientation=horizontal]:after:border-b',
    'data-[orientation=vertical]:max-w-1/2 data-[orientation=vertical]:shrink-0 data-[orientation=vertical]:flex-col data-[orientation=vertical]:after:-mt-px data-[orientation=vertical]:after:h-px data-[orientation=vertical]:after:border-e',
  ],
});

const focusStyles =
  'focus-visible:z-10 focus-visible:rounded-4 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black focus-visible:ring-2 focus-visible:ring-yellow-300';

const tabsTab = tv({
  base: [
    'relative -ms-px -mt-px min-w-0 cursor-default border border-solid-gray-420 bg-white p-4 text-start text-dns-16N-120',
    'before:pointer-events-none before:absolute before:bg-solid-gray-50',
    'after:pointer-events-none after:absolute data-selected:not-focus-visible:after:bg-white',
    'data-[orientation=horizontal]:pt-[calc(--spacing(4)+5px)] data-[orientation=horizontal]:before:inset-x-0 data-[orientation=horizontal]:before:top-0 data-[orientation=horizontal]:before:h-[5px]',
    'data-[orientation=horizontal]:data-selected:before:-top-px data-[orientation=horizontal]:data-selected:before:h-[6px]',
    'data-[orientation=horizontal]:after:inset-x-0 data-[orientation=horizontal]:after:-bottom-px data-[orientation=horizontal]:after:h-px',
    'data-[orientation=vertical]:ps-[calc(--spacing(4)+5px)] data-[orientation=vertical]:before:inset-y-0 data-[orientation=vertical]:before:inset-s-0 data-[orientation=vertical]:before:w-[5px]',
    'data-[orientation=vertical]:data-selected:before:-inset-s-px data-[orientation=vertical]:data-selected:before:w-[6px]',
    'data-[orientation=vertical]:after:inset-y-0 data-[orientation=vertical]:after:-inset-e-px data-[orientation=vertical]:after:w-px',
    'data-selected:font-bold data-selected:before:bg-key-900',
    'not-data-selected:not-data-disabled:hover:bg-solid-gray-50 not-data-selected:not-data-disabled:hover:underline not-data-selected:not-data-disabled:hover:underline-offset-3 not-data-selected:not-data-disabled:hover:before:bg-solid-gray-420',
    'data-disabled:text-solid-gray-536 forced-colors:data-disabled:text-[GrayText]',
    'forced-colors:before:bg-[Canvas] forced-colors:data-selected:before:forced-color-adjust-none forced-colors:data-selected:before:bg-[ButtonText]',
    'forced-colors:data-selected:not-focus-visible:after:forced-color-adjust-none forced-colors:data-selected:not-focus-visible:after:bg-[Canvas]',
    focusStyles,
  ],
});

const tabsPanel = tv({
  base: [
    'min-w-0 border border-solid-gray-420 bg-white p-4 data-ending-style:hidden',
    'data-[orientation=horizontal]:border-t-0 data-[orientation=vertical]:flex-1 data-[orientation=vertical]:border-s-0',
    focusStyles,
  ],
});

export type TabsProps<T extends string = string> = Omit<ComponentProps<typeof SDKTabs<T>>, 'loop'>;
export type TabsListProps = ComponentProps<typeof SDKTabsList>;
export type TabsTabProps = ComponentProps<typeof SDKTabsTab>;
export type TabsPanelProps = ComponentProps<typeof SDKTabsPanel>;

export function Tabs<T extends string = string>({ className, ...props }: TabsProps<T>) {
  return (
    <SDKTabs<T> {...props} loop={false} className={composeTailwindRenderProps(className, tabs())} />
  );
}

export function TabsList({ className, ...props }: TabsListProps) {
  return <SDKTabsList {...props} className={composeTailwindRenderProps(className, tabsList())} />;
}

export function TabsTab({ className, ...props }: TabsTabProps) {
  return <SDKTabsTab {...props} className={composeTailwindRenderProps(className, tabsTab())} />;
}

export function TabsPanel({ className, keepMounted = true, ...props }: TabsPanelProps) {
  return (
    <SDKTabsPanel
      {...props}
      keepMounted={keepMounted}
      className={composeTailwindRenderProps(className, tabsPanel())}
    />
  );
}
