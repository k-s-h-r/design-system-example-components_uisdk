import type { ComponentProps, ReactNode } from 'react';
import { tv, twMerge } from '../utils';

export type MenuListProps = ComponentProps<'ul'>;
export type MenuListItemProps = ComponentProps<'li'>;

type MenuListEntryProps = {
  startIcon?: ReactNode;
  endIcon?: ReactNode;
};

export type MenuListLinkProps = ComponentProps<'a'> & MenuListEntryProps & { href: string };
export type MenuListButtonProps = ComponentProps<'button'> & MenuListEntryProps;

const menuListEntryStyles = tv({
  base: [
    'flex min-h-11 w-full items-center gap-2 px-4 py-2 text-start text-dns-16N-130 text-solid-gray-900',
    'hover:bg-solid-gray-50 hover:underline active:bg-solid-gray-100',
    'focus-visible:relative focus-visible:z-10 focus-visible:bg-yellow-300 focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-black',
    'aria-[current=page]:bg-blue-50 aria-[current=page]:text-blue-1000 aria-[current=page]:font-bold',
    'disabled:text-solid-gray-420 disabled:hover:bg-transparent disabled:hover:no-underline',
  ],
});

export function MenuList({ className, ...props }: MenuListProps) {
  // Safari drops list semantics for unmarked lists outside navigation landmarks.
  // oxlint-disable-next-line jsx-a11y/no-redundant-roles
  return <ul role='list' className={twMerge('m-0 list-none p-0', className)} {...props} />;
}

export function MenuListItem(props: MenuListItemProps) {
  return <li {...props} />;
}

function MenuListEntry({
  startIcon,
  endIcon,
  children,
}: MenuListEntryProps & { children?: ReactNode }) {
  return (
    <>
      {startIcon && (
        <span aria-hidden='true' className='shrink-0'>
          {startIcon}
        </span>
      )}
      <span className='min-w-0 flex-1 wrap-break-word'>{children}</span>
      {endIcon && (
        <span aria-hidden='true' className='shrink-0'>
          {endIcon}
        </span>
      )}
    </>
  );
}

export function MenuListLink({
  className,
  startIcon,
  endIcon,
  children,
  ...props
}: MenuListLinkProps) {
  return (
    <a className={menuListEntryStyles({ className })} {...props}>
      <MenuListEntry startIcon={startIcon} endIcon={endIcon}>
        {children}
      </MenuListEntry>
    </a>
  );
}

export function MenuListButton({
  className,
  startIcon,
  endIcon,
  children,
  type = 'button',
  ...props
}: MenuListButtonProps) {
  return (
    <button type={type} className={menuListEntryStyles({ className })} {...props}>
      <MenuListEntry startIcon={startIcon} endIcon={endIcon}>
        {children}
      </MenuListEntry>
    </button>
  );
}
