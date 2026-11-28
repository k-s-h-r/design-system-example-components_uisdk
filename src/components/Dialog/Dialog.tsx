'use client';

import {
  createDialogController,
  DialogBackdrop,
  Dialog as SdkDialog,
  DialogClose as SdkDialogClose,
  DialogContent as SdkDialogContent,
  DialogTitle as SdkDialogTitle,
  DialogTrigger as SdkDialogTrigger,
} from '@ui-sdk/react/dialog';
import { type ComponentProps, createContext, type ReactNode, useContext, useState } from 'react';
import type { VariantProps } from 'tailwind-variants';
import { composeTailwindRenderProps, tv, twMerge } from '../utils';

const dialogOverlayStyles = tv({
  base: [
    'fixed inset-0 z-50 bg-black/45',
    'data-starting-style:animate-in data-ending-style:animate-out',
    'data-starting-style:fade-in-0 data-ending-style:fade-out-0',
    'data-ending-style:duration-300',
  ],
});

const dialogContentStyles = tv({
  base: [
    'fixed z-50 max-h-dvh overflow-y-auto bg-white shadow-lg',
    'data-starting-style:animate-in data-ending-style:animate-out',
    'data-starting-style:duration-500 data-ending-style:duration-300',
    'ease-in-out',
  ],
  variants: {
    placement: {
      center: [
        'left-1/2 top-1/2 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl border border-solid-gray-200 p-6 desktop:p-10',
        'md:w-full',
        // Centered dialogs should only fade/zoom. Slide utilities here cause the current
        // diagonal movement from the top-left because they stack with the fixed centering transform.
        'data-starting-style:fade-in-0 data-ending-style:fade-out-0',
        'data-starting-style:zoom-in-95 data-ending-style:zoom-out-95',
      ],
      top: 'inset-x-0 top-0 border-b data-starting-style:slide-in-from-top data-ending-style:slide-out-to-top',
      bottom:
        'inset-x-0 bottom-0 border-t data-starting-style:slide-in-from-bottom data-ending-style:slide-out-to-bottom',
      left: 'inset-y-0 left-0 h-full w-3/4 border-r data-starting-style:slide-in-from-left data-ending-style:slide-out-to-left sm:max-w-sm',
      right:
        'inset-y-0 right-0 h-full w-3/4 border-l data-starting-style:slide-in-from-right data-ending-style:slide-out-to-right sm:max-w-sm',
    },
  },
  defaultVariants: {
    placement: 'center',
  },
});

const dialogInnerStyles = tv({
  base: 'h-full outline-none',
  variants: {
    placement: {
      center: 'grid gap-4',
      top: 'h-full',
      bottom: 'h-full',
      left: 'h-full',
      right: 'h-full',
    },
  },
  defaultVariants: {
    placement: 'center',
  },
});

const closeButtonStyles = tv({
  base: 'absolute right-4 top-4 rounded-sm focus-visible:outline-4 focus-visible:outline-black focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-yellow-300',
});

const dialogHeaderStyles = tv({
  base: 'flex flex-col space-y-1.5 text-center sm:text-left',
});

const dialogFooterStyles = tv({
  base: 'flex flex-col gap-4 sm:flex-row-reverse desktop:mt-6',
});

const dialogTitleStyles = tv({
  base: 'text-std-24B-150 desktop:text-std-28B-150',
});

type DialogProps = ComponentProps<typeof SdkDialog>;
type DialogCloseHandler = () => void;
const DialogCloseContext = createContext<DialogCloseHandler>(() => {});

export function Dialog({ children, controller, ...props }: DialogProps) {
  const [defaultController] = useState(() => createDialogController());
  const dialog = controller ?? defaultController;

  return (
    <DialogCloseContext.Provider
      value={() => {
        dialog.close();
      }}
    >
      <SdkDialog
        {...props}
        controller={dialog}
        pendingAnnouncement={props.pendingAnnouncement ?? '処理中'}
      >
        {children}
      </SdkDialog>
    </DialogCloseContext.Provider>
  );
}

const DialogTrigger = SdkDialogTrigger;
function DialogClose(props: ComponentProps<typeof SdkDialogClose>) {
  return <SdkDialogClose {...props} />;
}

function DialogOverlay({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof DialogBackdrop>, 'children'> & { children?: ReactNode }) {
  return (
    <>
      <DialogBackdrop
        {...props}
        className={composeTailwindRenderProps(className, dialogOverlayStyles())}
      />
      {children}
    </>
  );
}

export interface DialogContentProps
  extends Omit<ComponentProps<typeof SdkDialogContent>, 'children'>,
    Omit<VariantProps<typeof dialogContentStyles>, 'placement'> {
  children?: ReactNode | ((state: { close: DialogCloseHandler }) => ReactNode);
  closeButton?: boolean;
  side?: Exclude<VariantProps<typeof dialogContentStyles>['placement'], 'center'>;
}

function DialogContent({
  children,
  className,
  closeButton = true,
  side,
  ...props
}: DialogContentProps) {
  const placement = side ?? 'center';
  const close = useContext(DialogCloseContext);

  return (
    <SdkDialogContent
      {...props}
      className={(state) =>
        dialogContentStyles({
          placement,
          className: twMerge(
            side ? 'h-full p-6' : undefined,
            typeof className === 'function' ? className(state) : className,
          ),
        })
      }
    >
      <div className={dialogInnerStyles({ placement })}>
        {typeof children === 'function' ? children({ close }) : children}
        {closeButton && (
          <SdkDialogClose aria-label='閉じる' className={closeButtonStyles()}>
            <svg aria-hidden={true} width='24' height='24' viewBox='0 0 24 24' fill='none'>
              <path
                d='M6.39961 18.6496L5.34961 17.5996L10.9496 11.9996L5.34961 6.39961L6.39961 5.34961L11.9996 10.9496L17.5996 5.34961L18.6496 6.39961L13.0496 11.9996L18.6496 17.5996L17.5996 18.6496L11.9996 13.0496L6.39961 18.6496Z'
                fill='currentColor'
              />
            </svg>
          </SdkDialogClose>
        )}
      </div>
    </SdkDialogContent>
  );
}

const DialogHeader = ({ className, ...props }: ComponentProps<'div'>) => (
  <div {...props} className={dialogHeaderStyles({ className })} />
);

const DialogFooter = ({ className, ...props }: ComponentProps<'div'>) => (
  <div {...props} className={dialogFooterStyles({ className })} />
);

const DialogTitle = ({ className, ...props }: ComponentProps<typeof SdkDialogTitle>) => (
  <SdkDialogTitle
    {...props}
    className={composeTailwindRenderProps(className, dialogTitleStyles())}
  />
);

export {
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
};
