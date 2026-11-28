import type { VariantProps } from 'tailwind-variants';
import { NativeLink, type NativeLinkProps } from '../Link/NativeLink';
import { tv } from '../utils';

const scrollToTopButtonStyles = tv({
  base: [
    'focus-visible:outline-4 focus-visible:outline-black focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-yellow-300',
    'flex size-14 cursor-pointer items-center justify-center rounded-full border border-blue-900 bg-white text-blue-900',
    'hover:border-blue-1000 hover:bg-blue-200 hover:text-blue-1000',
    'active:border-blue-1200 active:bg-blue-300 active:text-blue-1200',
    'aria-disabled:border-solid-gray-400 aria-disabled:bg-white aria-disabled:text-solid-gray-400',
    'aria-disabled:pointer-events-none',
    'disabled:border-solid-gray-400 disabled:bg-white disabled:text-solid-gray-400',
  ],
});

export interface ScrollToTopButtonProps
  extends NativeLinkProps,
    VariantProps<typeof scrollToTopButtonStyles> {}

/**
 * @deprecated
 * ※ このコンポーネントはアクセシビリティまたはユーザビリティの観点等から、現在は使用が推奨されません。やむを得ず使用する場合は、不利益があるユーザーの存在を踏まえたうえで注意深く使用してください。
 */
const ScrollToTopButton = (props: ScrollToTopButtonProps) => {
  const { 'aria-label': ariaLabelProp, className, ...rest } = props;
  const ariaLabel = ariaLabelProp ?? 'ページ上部に戻る';

  return (
    <NativeLink {...rest} aria-label={ariaLabel} className={scrollToTopButtonStyles({ className })}>
      <svg aria-hidden={true} fill='none' height='16' viewBox='0 0 15 16' width='15'>
        <path
          d='M6.75 15.5L6.75 3.37303L1.05383 9.06918L0 7.99998L7.49997 0.5L15 7.99998L13.9461 9.06918L8.24995 3.37303L8.24995 15.5H6.75Z'
          fill='currentColor'
        />
      </svg>
    </NativeLink>
  );
};

export { ScrollToTopButton, scrollToTopButtonStyles };
