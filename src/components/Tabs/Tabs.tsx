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
  base: 'isolate flex min-w-0 flex-col text-std-16N-170 text-solid-gray-800 wrap-anywhere',
});

const tabsList = tv({
  base: [
    'relative z-0 flex flex-wrap ps-px pt-px',
    'after:-ms-px after:w-px after:grow after:border-b after:border-solid-gray-420',
  ],
});

const focusStyles =
  'focus-visible:z-10 focus-visible:rounded-4 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black focus-visible:ring-2 focus-visible:ring-yellow-300';

const tabsTab = tv({
  base: [
    'relative -ms-px -mt-px min-w-0 cursor-default border border-solid-gray-420 bg-white p-4 pt-[calc(--spacing(4)+5px)] text-start text-dns-16N-120 tracking-normal',
    'before:pointer-events-none before:absolute before:inset-x-0 before:-top-px before:h-1.5 before:bg-solid-gray-50',
    'data-selected:font-bold data-selected:before:bg-blue-900 data-selected:not-focus-visible:border-b-white',
    'not-data-selected:not-data-disabled:hover:bg-solid-gray-50 not-data-selected:not-data-disabled:hover:underline not-data-selected:not-data-disabled:hover:underline-offset-3 not-data-selected:not-data-disabled:hover:before:bg-solid-gray-420',
    'data-disabled:text-solid-gray-536 forced-colors:data-disabled:text-[GrayText]',
    'forced-colors:before:bg-[Canvas] forced-colors:data-selected:before:forced-color-adjust-none forced-colors:data-selected:before:bg-[ButtonText] forced-colors:data-selected:not-focus-visible:border-b-[Canvas]',
    focusStyles,
  ],
});

const tabsPanel = tv({
  base: [
    'border border-t-0 border-solid-gray-420 bg-white p-4 data-ending-style:hidden',
    focusStyles,
  ],
});

export type TabsProps<T extends string = string> = Omit<
  ComponentProps<typeof SDKTabs<T>>,
  'orientation' | 'loop'
>;
export type TabsListProps = ComponentProps<typeof SDKTabsList>;
export type TabsTabProps = ComponentProps<typeof SDKTabsTab>;
export type TabsPanelProps = ComponentProps<typeof SDKTabsPanel>;

export function Tabs<T extends string = string>({ className, ...props }: TabsProps<T>) {
  return (
    <SDKTabs<T>
      {...props}
      orientation='horizontal'
      loop={false}
      className={composeTailwindRenderProps(className, tabs())}
    />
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
