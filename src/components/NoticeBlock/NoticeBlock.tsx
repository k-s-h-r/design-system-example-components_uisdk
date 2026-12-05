import { type ComponentProps, createElement } from 'react';
import type { HeadingLevel } from '../Heading';
import { tv } from '../utils';

const noticeBlockStyles = tv({
  base: 'rounded-12 border border-solid-gray-536 bg-white px-4 py-3 text-solid-gray-800 text-std-16N-170 wrap-anywhere',
});

const noticeBlockTitleStyles = tv({
  base: 'mb-1 text-std-16B-170',
});

export type NoticeBlockProps = ComponentProps<'div'>;

export function NoticeBlock({ className, ...rest }: NoticeBlockProps) {
  return <div role='note' {...rest} className={noticeBlockStyles({ className })} />;
}

export interface NoticeBlockTitleProps extends ComponentProps<'h2'> {
  headingLevel?: Exclude<HeadingLevel, 'h1'>;
}

export function NoticeBlockTitle({
  className,
  headingLevel = 'h2',
  ...rest
}: NoticeBlockTitleProps) {
  return createElement(headingLevel, { ...rest, className: noticeBlockTitleStyles({ className }) });
}
