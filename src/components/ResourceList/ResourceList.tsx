import type { ComponentProps, ReactNode } from 'react';
import { tv } from '../utils';

const resourceListStyles = tv({
  base: 'grid',
  variants: {
    variant: {
      divided: 'divide-y divide-solid-gray-420 border-y border-solid-gray-420',
      outlined: 'gap-2 [&>li]:rounded-8 [&>li]:border',
    },
  },
  defaultVariants: { variant: 'divided' },
});

const resourceItemStyles = tv({
  base: 'flex min-w-0 flex-wrap items-start gap-x-4 gap-y-2 border-solid-gray-420 bg-white p-4 text-solid-gray-800',
  variants: {
    selected: {
      true: 'border-blue-900 bg-blue-50 forced-colors:border-[Highlight]',
    },
  },
});

export interface ResourceListProps extends ComponentProps<'ul'> {
  variant?: 'divided' | 'outlined';
}

export function ResourceList({ variant, className, ...props }: ResourceListProps) {
  return (
    // oxlint-disable-next-line jsx-a11y/no-redundant-roles -- Safari suppresses list semantics when markers are hidden.
    <ul {...props} role='list' className={resourceListStyles({ variant, className })} />
  );
}

export interface ResourceListItemProps extends ComponentProps<'li'> {
  leading?: ReactNode;
  actions?: ReactNode;
  selected?: boolean;
}

export function ResourceListItem({
  leading,
  actions,
  selected,
  children,
  className,
  ...props
}: ResourceListItemProps) {
  return (
    <li {...props} className={resourceItemStyles({ selected, className })}>
      {leading != null && <div className='shrink-0'>{leading}</div>}
      <div className='grid min-w-0 flex-1 gap-1 text-std-16N-170 [overflow-wrap:anywhere]'>
        {children}
      </div>
      {actions != null && (
        <div className='ml-auto flex shrink-0 flex-wrap items-center gap-3'>{actions}</div>
      )}
    </li>
  );
}
