import type { ComponentProps } from 'react';
import { tv } from '../utils';

const blockquoteStyles = tv({
  base: [
    'mx-[2.5rem] my-0 border-s-[8px] border-solid border-solid-gray-536 py-[0.5rem] ps-[1.5rem] pe-[1rem]',
    '[&>*:first-child]:mt-0! [&>*:last-child]:mb-0!',
  ],
});

export type BlockquoteProps = ComponentProps<'blockquote'>;

export function Blockquote({ className, ...props }: BlockquoteProps) {
  return <blockquote className={blockquoteStyles({ className })} {...props} />;
}
