import { Button as SdkButton } from '@ui-sdk/react/button';
import type { ComponentProps, MouseEvent } from 'react';
import type { VariantProps } from 'tailwind-variants';
import { tv } from '../utils';

const buttonStyles = tv({
  base: [
    'focus-visible:outline-4 focus-visible:outline-black focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-yellow-300',
    'inline-flex w-fit max-w-full cursor-pointer items-center justify-center gap-x-1 decoration-1 underline-offset-3',
    'aria-disabled:pointer-events-none aria-disabled:cursor-default disabled:cursor-default',
    'forced-colors:aria-disabled:text-[GrayText] forced-colors:disabled:text-[GrayText]',
  ],
  variants: {
    variant: {
      primary: [
        'border-4 border-double border-transparent bg-blue-900 text-white',
        'hover:bg-blue-1000 hover:underline',
        'active:bg-blue-1200 active:underline',
        'aria-disabled:bg-solid-gray-300 aria-disabled:text-solid-gray-50 aria-disabled:no-underline',
        'disabled:bg-solid-gray-300 disabled:text-solid-gray-50 disabled:no-underline',
        'forced-colors:aria-disabled:border-[GrayText] forced-colors:disabled:border-[GrayText]',
      ],
      secondary: [
        'border border-blue-900 bg-white text-blue-900',
        'hover:border-blue-1000 hover:bg-blue-200 hover:text-blue-1000 hover:underline',
        'active:border-blue-1200 active:bg-blue-300 active:text-blue-1200 active:underline',
        'aria-disabled:border-current aria-disabled:bg-white aria-disabled:text-solid-gray-300 aria-disabled:no-underline',
        'disabled:border-current disabled:bg-white disabled:text-solid-gray-300 disabled:no-underline',
        'forced-colors:aria-disabled:border-[GrayText] forced-colors:disabled:border-[GrayText]',
      ],
      tertiary: [
        'border-none bg-transparent text-blue-900 underline',
        'hover:bg-blue-50 hover:text-blue-1000 hover:decoration-[calc(3*var(--px-to-rem))]',
        'active:bg-blue-100 active:text-blue-1200',
        'focus-visible:bg-yellow-300',
        'aria-disabled:bg-transparent aria-disabled:text-solid-gray-300 aria-disabled:decoration-auto',
        'disabled:bg-transparent disabled:text-solid-gray-300 disabled:decoration-auto',
      ],
    },
    size: {
      lg: 'min-w-[calc(136*var(--px-to-rem))] min-h-14 rounded-8 px-4 py-3 text-oln-16B-100',
      md: 'min-w-24 min-h-12 rounded-8 px-4 py-2 text-oln-16B-100',
      sm: 'relative min-w-20 min-h-9 rounded-6 px-3 py-0.5 text-oln-16B-100 after:absolute after:inset-x-0 after:-inset-y-full after:m-auto after:h-[44px]',
      xs: 'relative min-w-18 min-h-7 rounded-4 px-2 py-0.5 text-oln-14B-100 after:absolute after:inset-x-0 after:-inset-y-full after:m-auto after:h-[44px]',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'md',
  },
});

export interface ButtonProps
  extends ComponentProps<typeof SdkButton>, VariantProps<typeof buttonStyles> {
  isDisabled?: boolean;
  onPress?: (event: MouseEvent<HTMLElement>) => unknown;
}

export function Button({
  className,
  disabled,
  isDisabled,
  onClick,
  onPress,
  size,
  variant,
  ...props
}: ButtonProps) {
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
        buttonStyles({
          size,
          variant,
          className: typeof className === 'function' ? className(state) : className,
        })
      }
    />
  );
}

export { buttonStyles };
