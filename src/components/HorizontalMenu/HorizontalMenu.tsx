'use client';

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  type NavigationMenuProps,
} from '@ui-sdk/react/navigation-menu';
import type { ComponentProps, ReactNode } from 'react';
import { twMerge } from '../utils';

type HorizontalMenuItemBase = {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
};

export type HorizontalMenuItemData = HorizontalMenuItemBase &
  (
    | {
        kind: 'link';
        href: string;
        current?: boolean;
      }
    | {
        kind: 'panel';
        content: ReactNode;
        currentSection?: boolean;
        align?: 'start' | 'end';
      }
  );

export type HorizontalMenuProps = Pick<
  NavigationMenuProps,
  'value' | 'defaultValue' | 'onValueChange'
> &
  Omit<ComponentProps<'nav'>, 'children' | 'onChange'> & {
    items: readonly HorizontalMenuItemData[];
  };

const itemClassName = twMerge(
  'group relative inline-flex min-h-12 w-full items-center justify-center gap-2 px-4 py-2',
  'border-b-4 border-transparent text-dns-16N-130 text-solid-gray-900',
  'hover:bg-solid-gray-50 hover:underline active:bg-solid-gray-100',
  'focus-visible:z-10 focus-visible:bg-yellow-300 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-black',
  'aria-[current=page]:border-blue-1000 aria-[current=page]:font-bold aria-[current=page]:text-blue-1000',
  'data-current-section:border-blue-1000 data-current-section:font-bold data-current-section:text-blue-1000',
  'data-open:border-black data-open:bg-solid-gray-100 data-open:font-bold data-open:text-solid-gray-900',
);

export function HorizontalMenu({ items, className, ...props }: HorizontalMenuProps) {
  return (
    <NavigationMenu
      aria-label={props['aria-labelledby'] ? undefined : 'グローバルナビゲーション'}
      className={twMerge('min-w-0', className)}
      openOnHover={false}
      {...props}
    >
      <NavigationMenuList className='m-0 flex list-none flex-wrap items-stretch p-0'>
        {items.map((item) => {
          const label = (
            <>
              {item.icon && <span aria-hidden='true'>{item.icon}</span>}
              <span>{item.label}</span>
            </>
          );
          return (
            <NavigationMenuItem key={item.id} value={item.id} className='flex'>
              {item.kind === 'link' ? (
                <NavigationMenuLink
                  className={itemClassName}
                  current={item.current}
                  href={item.href}
                >
                  {label}
                </NavigationMenuLink>
              ) : (
                <>
                  <NavigationMenuTrigger
                    className={itemClassName}
                    data-current-section={item.currentSection || undefined}
                  >
                    {label}
                    <svg
                      aria-hidden='true'
                      width='16'
                      height='16'
                      viewBox='0 0 16 16'
                      className='shrink-0 group-data-open:rotate-180'
                    >
                      <path d='M3 6l5 5 5-5' fill='none' stroke='currentColor' strokeWidth='1.5' />
                    </svg>
                  </NavigationMenuTrigger>
                  <NavigationMenuContent
                    side='bottom'
                    align={item.align ?? 'start'}
                    collisionPadding={8}
                    className='z-50 max-h-(--available-height) max-w-(--available-width) overflow-auto rounded-8 border border-solid-gray-420 bg-white shadow-1'
                  >
                    {item.content}
                  </NavigationMenuContent>
                </>
              )}
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
