import { Button as SdkButton } from '@ui-sdk/react/button';
import type { ComponentProps, MouseEvent } from 'react';
import type { VariantProps } from 'tailwind-variants';
import { tv } from '../utils';

const triggerButtonStyles = tv({
  base: [
    'focus-visible:outline-4 focus-visible:outline-black focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-yellow-300',
    'text-solid-gray-900 text-oln-16N-100',
    'inline-flex w-fit touch-manipulation',
    'hover:bg-solid-gray-50',
    'focus-visible:bg-yellow-300',
  ],
  variants: {
    orientation: {
      horizontal: [
        'min-h-11 flex-row items-center gap-1 rounded-6 px-3 py-1.5',
        'hover:underline hover:underline-offset-[calc(3*var(--px-to-rem))]',
      ],
      vertical: [
        'min-h-11 min-w-11 flex-col items-center justify-center gap-1 rounded-4 p-0.5 pt-1',
        'text-[0.625rem] leading-none tracking-tighter',
        'hover:outline-1 hover:outline-offset-0',
      ],
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
});

export interface TriggerButtonProps
  extends ComponentProps<typeof SdkButton>,
    VariantProps<typeof triggerButtonStyles> {
  isDisabled?: boolean;
  onPress?: (event: MouseEvent<HTMLElement>) => unknown;
}

export function TriggerButton({
  className,
  disabled,
  isDisabled,
  onClick,
  onPress,
  orientation,
  ...props
}: TriggerButtonProps) {
  const nativeDisabled = disabled ?? isDisabled;
  const ariaDisabled = props['aria-disabled'] === true || props['aria-disabled'] === 'true';

  return (
    <SdkButton
      {...props}
      disabled={nativeDisabled || ariaDisabled}
      focusableWhenDisabled={props.focusableWhenDisabled ?? (ariaDisabled && !nativeDisabled)}
      onClick={onClick ?? onPress}
      pendingAnnouncement={props.pendingAnnouncement ?? '処理中'}
      className={(state) =>
        triggerButtonStyles({
          orientation,
          className: typeof className === 'function' ? className(state) : className,
        })
      }
    />
  );
}

export { triggerButtonStyles };
