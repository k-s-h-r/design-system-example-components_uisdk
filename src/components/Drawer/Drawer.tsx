'use client';

import {
  Drawer as SdkDrawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
} from '@ui-sdk/react/drawer';
import { ScrollArea, ScrollAreaContent, ScrollAreaViewport } from '@ui-sdk/react/scroll-area';
import { type ComponentProps, type ReactNode, useId } from 'react';
import { Button } from '../Button';
import { tv } from '../utils';

export { DrawerTrigger } from '@ui-sdk/react/drawer';

export type DrawerProps = Pick<
  ComponentProps<typeof SdkDrawer>,
  'children' | 'open' | 'defaultOpen' | 'onOpenChange' | 'onOpenChangeComplete'
> & {
  side?: 'left' | 'right';
};

export type DrawerPanelProps = Pick<
  ComponentProps<typeof DrawerContent>,
  'initialFocus' | 'finalFocus' | 'keepMounted'
> & {
  children: ReactNode;
  title: ReactNode;
  closeLabel?: string;
  fullWidth?: boolean;
  className?: string;
};

const drawerPanelStyles = tv({
  base: 'flex h-dvh flex-col bg-white text-solid-gray-900 shadow-2',
  variants: {
    fullWidth: { true: 'w-full', false: 'w-[calc(100%-2rem)] max-w-sm' },
  },
});

export function Drawer({ side = 'right', ...props }: DrawerProps) {
  return <SdkDrawer {...props} modal side={side} />;
}

export function DrawerPanel({
  title,
  closeLabel = '閉じる',
  fullWidth = false,
  className,
  children,
  ...props
}: DrawerPanelProps) {
  const titleId = useId();

  return (
    <>
      <DrawerBackdrop className='bg-black/45' />
      <DrawerContent {...props} className={drawerPanelStyles({ fullWidth, className })}>
        <div className='flex shrink-0 items-center justify-between gap-4 border-b border-solid-gray-420 p-4'>
          <DrawerTitle className='min-w-0 wrap-break-word text-std-20B-150' id={titleId}>
            {title}
          </DrawerTitle>
          <DrawerClose className='shrink-0' render={<Button size='sm' variant='tertiary' />}>
            {closeLabel}
          </DrawerClose>
        </div>
        <ScrollArea className='min-h-0 flex-1'>
          <ScrollAreaViewport
            aria-labelledby={titleId}
            className='h-full overscroll-contain focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-black'
            render={<section />}
          >
            <ScrollAreaContent>{children}</ScrollAreaContent>
          </ScrollAreaViewport>
        </ScrollArea>
      </DrawerContent>
    </>
  );
}
