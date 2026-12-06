import type { ComponentProps, ReactNode } from 'react';
import { tv } from '../utils';

const cardStyles = tv({
  slots: {
    root: 'grid min-w-0 rounded-8 border border-solid-gray-420 bg-white text-solid-gray-800',
    media: 'min-w-0 rounded-t-[inherit] [&>img]:rounded-t-[inherit]',
    main: 'grid min-w-0 content-start gap-2 p-4 text-std-16N-170 sm:p-6',
    sub: 'flex flex-wrap items-center justify-end gap-3 border-t border-solid-gray-420 p-4 sm:px-6',
  },
  variants: {
    horizontal: {
      true: {
        root: 'sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]',
        media:
          'sm:row-span-2 sm:rounded-t-none sm:rounded-l-[inherit] sm:[&>img]:rounded-t-none sm:[&>img]:rounded-l-[inherit]',
        main: 'sm:col-start-2',
        sub: 'sm:col-start-2',
      },
    },
  },
});

export interface CardProps extends ComponentProps<'article'> {
  media?: ReactNode;
  actions?: ReactNode;
  layout?: 'vertical' | 'horizontal';
}

export function Card({
  media,
  actions,
  layout = 'vertical',
  children,
  className,
  ...props
}: CardProps) {
  const styles = cardStyles({ horizontal: layout === 'horizontal' && media != null });

  return (
    <article {...props} className={styles.root({ className })}>
      {media != null && <div className={styles.media()}>{media}</div>}
      <div className={styles.main()}>{children}</div>
      {actions != null && <div className={styles.sub()}>{actions}</div>}
    </article>
  );
}
