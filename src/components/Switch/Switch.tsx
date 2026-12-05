import { Switch as SdkSwitch, SwitchThumb } from '@ui-sdk/react/switch';
import type { ComponentProps } from 'react';
import { composeTailwindRenderProps, tv } from '../utils';

const switchStyles = tv({
  base: [
    'group/switch inline-flex min-h-11 shrink-0 touch-manipulation select-none items-center rounded-full',
    '[-webkit-tap-highlight-color:transparent]',
    'focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-black focus-visible:ring-2 focus-visible:ring-yellow-300',
    'forced-colors:focus-visible:outline-[Highlight]',
  ],
});

const trackStyles = tv({
  base: [
    'flex w-14 rounded-full border-2 border-solid-gray-600 bg-white p-1',
    'group-data-checked/switch:border-blue-900 group-data-checked/switch:bg-blue-50',
    'group-hover/switch:border-black group-hover/switch:ring-4 group-hover/switch:ring-solid-gray-420',
    'group-data-checked/switch:group-hover/switch:border-blue-1100',
    'group-active/switch:ring-6 group-active/switch:ring-solid-gray-600',
    'group-data-disabled/switch:border-solid-gray-300! group-data-disabled/switch:bg-solid-gray-50! group-data-disabled/switch:ring-0!',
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
            fill='none'
          >
            <path
              d='M7 12l3.5 3.5L17 9'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            />
          </svg>
        </SwitchThumb>
      </span>
    </SdkSwitch>
  );
}
