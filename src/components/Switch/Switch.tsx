import { Switch as SdkSwitch, SwitchThumb } from '@ui-sdk/react/switch';
import { type ComponentProps, useId } from 'react';
import { composeTailwindRenderProps, tv } from '../utils';

const switchStyles = tv({
  base: [
    'group/switch relative inline-flex shrink-0 touch-manipulation select-none items-center',
    'before:absolute before:inset-x-0 [-webkit-tap-highlight-color:transparent]',
  ],
  variants: {
    mode: {
      false:
        'rounded-full before:-inset-y-1 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black focus-visible:ring-2 focus-visible:ring-yellow-300 forced-colors:focus-visible:outline-[Highlight]',
      true: 'gap-4 text-oln-16N-100 text-solid-gray-800 before:-inset-y-2 data-disabled:text-solid-gray-300 focus-visible:outline-none forced-colors:data-disabled:text-[GrayText]',
    },
  },
  defaultVariants: { mode: false },
});

const trackRings =
  'group-hover/switch:ring-4 group-hover/switch:ring-solid-gray-420 group-active/switch:ring-6 group-active/switch:ring-solid-gray-600 group-data-disabled/switch:ring-0!';

const trackStyles = tv({
  base: [
    'flex w-14 rounded-full border-2 border-solid-gray-600 bg-white p-1',
    'group-data-checked/switch:border-blue-900 group-data-checked/switch:bg-blue-50',
    'group-hover/switch:border-black',
    'group-data-checked/switch:group-hover/switch:border-blue-1100',
    trackRings,
    'group-data-disabled/switch:border-solid-gray-300! group-data-disabled/switch:bg-solid-gray-50!',
    'forced-colors:forced-color-adjust-none forced-colors:border-[ButtonText]! forced-colors:bg-[Canvas]!',
    'forced-colors:group-data-checked/switch:border-[Highlight]! forced-colors:group-data-disabled/switch:border-[GrayText]!',
  ],
});

const thumbStyles = tv({
  base: [
    'grid size-6 shrink-0 place-items-center rounded-full bg-solid-gray-800 text-white',
    'data-checked:ms-auto data-checked:bg-blue-900',
    'group-hover/switch:bg-black group-hover/switch:data-checked:bg-blue-1100',
    'data-disabled:bg-solid-gray-300!',
    'forced-colors:bg-[ButtonText]! forced-colors:text-[Canvas]',
    'forced-colors:data-checked:bg-[Highlight]! forced-colors:data-checked:text-[HighlightText]',
    'forced-colors:data-disabled:bg-[GrayText]! forced-colors:data-disabled:text-[Canvas]',
  ],
});

const modeFocusStyles = tv({
  base: [
    'inline-flex items-center gap-4 rounded-full',
    'group-focus-visible/switch:outline-4 group-focus-visible/switch:outline-offset-2 group-focus-visible/switch:outline-black group-focus-visible/switch:ring-2 group-focus-visible/switch:ring-yellow-300',
    'forced-colors:group-focus-visible/switch:outline-[Highlight]',
  ],
});

const modeControlStyles = tv({
  base: ['relative w-15 shrink-0 rounded-full p-1.5', trackRings],
});

const modeRailStyles = tv({
  base: [
    'block h-4 rounded-full border-2 border-blue-900 bg-blue-100 group-hover/switch:border-blue-1100',
    'group-data-disabled/switch:border-solid-gray-300! group-data-disabled/switch:bg-solid-gray-50',
    'forced-colors:forced-color-adjust-none forced-colors:border-[ButtonText]! forced-colors:bg-[Canvas]',
    'forced-colors:group-data-disabled/switch:border-[GrayText]!',
  ],
});

const modeThumbStyles = tv({
  base: [
    'absolute start-0 top-0 box-content size-6 rounded-full border-2 border-white bg-blue-900',
    'data-checked:start-8 group-hover/switch:bg-blue-1100 data-disabled:bg-solid-gray-300!',
    'forced-colors:forced-color-adjust-none forced-colors:border-[Canvas] forced-colors:bg-[ButtonText]!',
    'forced-colors:data-disabled:bg-[GrayText]!',
  ],
});

export type SwitchProps = Omit<ComponentProps<typeof SdkSwitch>, 'children'>;

export function Switch({ className, ...props }: SwitchProps) {
  return (
    <SdkSwitch {...props} className={composeTailwindRenderProps(className, switchStyles())}>
      <span aria-hidden='true' className={trackStyles()}>
        <SwitchThumb className={thumbStyles()}>
          <svg
            aria-hidden='true'
            className='hidden size-6 group-data-checked/switch:block'
            viewBox='0 0 24 24'
            fill='currentColor'
          >
            <path d='m10.4 16.3-4.1-4.1 1.2-1.3 2.9 2.9 6-6.1 1.3 1.2z' />
          </svg>
        </SwitchThumb>
      </span>
    </SdkSwitch>
  );
}

export interface ModeSwitchProps extends SwitchProps {
  leftLabel: string;
  rightLabel: string;
}

export function ModeSwitch({
  leftLabel,
  rightLabel,
  className,
  'aria-describedby': describedBy,
  'aria-label': ariaLabel,
  'aria-labelledby': labelledBy,
  ...props
}: ModeSwitchProps) {
  const id = useId();
  const leftLabelId = `${id}-off`;
  const rightLabelId = `${id}-on`;

  return (
    <SdkSwitch
      {...props}
      aria-label={ariaLabel}
      aria-labelledby={labelledBy ?? (ariaLabel ? undefined : rightLabelId)}
      aria-describedby={describedBy ? `${describedBy} ${leftLabelId}` : leftLabelId}
      className={composeTailwindRenderProps(className, switchStyles({ mode: true }))}
    >
      <span className={modeFocusStyles()}>
        <span id={leftLabelId}>
          <span className='sr-only'>オフのときは</span>
          {leftLabel}
        </span>
        <span aria-hidden='true' className={modeControlStyles()}>
          <span className={modeRailStyles()} />
          <SwitchThumb className={modeThumbStyles()} />
        </span>
      </span>
      <span id={rightLabelId}>{rightLabel}</span>
    </SdkSwitch>
  );
}
