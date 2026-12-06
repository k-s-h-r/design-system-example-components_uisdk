'use client';

import {
  Dialog as SdkDialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '@ui-sdk/react/dialog';
import type { ComponentProps, ReactNode } from 'react';
import { composeTailwindRenderProps, tv } from '../utils';

export type ModalDialogProps = Omit<
  ComponentProps<typeof SdkDialog>,
  'modal' | 'presentation' | 'persistentElements' | 'closeOnOutsidePress'
>;

export function ModalDialog({ pendingAnnouncement = '処理中', ...props }: ModalDialogProps) {
  return (
    <SdkDialog
      {...props}
      modal
      presentation='dialog'
      closeOnOutsidePress={false}
      pendingAnnouncement={pendingAnnouncement}
    />
  );
}

const viewportStyles = tv({
  base: [
    'fixed inset-0 z-50 m-0 h-dvh w-full max-h-none max-w-none border-0 bg-transparent p-0',
    'text-std-16N-170 wrap-break-word outline-none [color-scheme:dark]',
  ],
  variants: {
    scroll: {
      outer: 'overflow-y-auto [scrollbar-gutter:stable_both-edges]',
      inner: 'overflow-hidden',
    },
  },
});

const panelStyles = tv({
  base: [
    'flex min-h-0 min-w-[min(30rem,100%)] max-w-full flex-col gap-3 rounded-8',
    'border border-black bg-white text-solid-gray-800 shadow-3 [color-scheme:light] md:gap-4',
  ],
  variants: {
    scroll: {
      outer: 'shrink-0',
      inner: 'shrink overflow-y-auto [scrollbar-width:thin]',
    },
  },
});

const backdropStyles = tv({
  base: 'fixed inset-0 z-50 m-0 max-h-none max-w-none border-0 bg-opacity-gray-600 p-0 forced-colors:bg-[#000b]',
});

const positionerStyles = tv({
  base: [
    'flex h-full flex-col items-center px-4',
    'before:h-30 before:min-h-4 before:shrink-[9999] after:h-30 after:min-h-4 after:shrink-[9999]',
  ],
});

export interface ModalDialogContentProps extends Omit<
  ComponentProps<typeof DialogContent>,
  'children'
> {
  children?: ReactNode;
  scroll?: 'outer' | 'inner';
  width?: string;
}

export function ModalDialogContent({
  children,
  className,
  initialFocus = '[data-modal-dialog-heading]',
  scroll = 'outer',
  width = 'fit-content',
  ...props
}: ModalDialogContentProps) {
  return (
    <>
      <DialogBackdrop className={backdropStyles()} />
      <DialogContent
        {...props}
        initialFocus={initialFocus}
        className={composeTailwindRenderProps(className, viewportStyles({ scroll }))}
      >
        <div className={positionerStyles()}>
          <div className={panelStyles({ scroll })} style={{ width }}>
            {children}
          </div>
        </div>
      </DialogContent>
    </>
  );
}

const headerStyles = tv({
  base: 'flex min-w-0 shrink-0 items-start gap-4 px-4 pt-2 md:px-6 md:pt-6',
});

export function ModalDialogHeader({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={headerStyles({ className })} />;
}

const headingStyles = tv({
  base: 'min-w-0 grow text-std-24B-150 outline-none md:text-std-28B-150',
});

export function ModalDialogHeading({ className, ...props }: ComponentProps<typeof DialogTitle>) {
  return (
    <DialogTitle
      {...props}
      data-modal-dialog-heading=''
      tabIndex={-1}
      className={composeTailwindRenderProps(className, headingStyles())}
    />
  );
}

const closeStyles = tv({
  base: [
    'flex w-fit shrink-0 cursor-pointer touch-manipulation items-center gap-1 rounded-6',
    'px-3 pt-1 pb-1.5 text-oln-16N-100 text-solid-gray-800',
    'hover:bg-solid-gray-50 hover:underline hover:underline-offset-3',
    'focus-visible:bg-yellow-300 focus-visible:outline-4 focus-visible:outline-black focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-yellow-300',
  ],
});

export function ModalDialogClose({
  className,
  ...props
}: Omit<ComponentProps<typeof DialogClose>, 'children'>) {
  return (
    <DialogClose {...props} className={composeTailwindRenderProps(className, closeStyles())}>
      <svg
        aria-hidden='true'
        className='mt-0.5 size-6 shrink-0 text-black forced-colors:text-current'
        viewBox='0 0 24 24'
      >
        <path
          d='m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4Z'
          fill='currentColor'
        />
      </svg>
      閉じる
    </DialogClose>
  );
}

const bodyStyles = tv({
  base: 'min-w-0 shrink-0 px-4 pb-8 md:px-6',
});

export function ModalDialogBody({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={bodyStyles({ className })} />;
}

const actionsStyles = tv({
  base: 'flex min-w-0 shrink-0 flex-col gap-4 px-4 pb-4 md:flex-row md:justify-center md:px-6 md:pb-6',
});

export function ModalDialogActions({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={actionsStyles({ className })} />;
}

const scrollAreaStyles = tv({
  base: [
    'flex min-h-[min(3rem,20dvh)] flex-col gap-3 overflow-y-auto [scrollbar-width:thin] md:gap-4',
    'not-first:-mt-1 not-first:border-t not-first:border-solid-gray-600 md:not-first:mt-2',
    'not-last:mb-1 not-last:border-b not-last:border-solid-gray-600 md:not-last:mb-2',
    'focus-visible:-outline-offset-2 focus-visible:outline-2 focus-visible:outline-black',
  ],
});

export function ModalDialogScrollArea({ className, ...props }: ComponentProps<'section'>) {
  return (
    <section
      {...props}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- A text-only scroll area must be reachable using the keyboard.
      tabIndex={0}
      className={scrollAreaStyles({ className })}
    />
  );
}

export {
  DialogClose as ModalDialogAction,
  DialogDescription as ModalDialogDescription,
  DialogTrigger as ModalDialogTrigger,
} from '@ui-sdk/react/dialog';
