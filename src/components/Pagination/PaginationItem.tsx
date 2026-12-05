import type { ButtonProps } from '../Button';
import { Button } from '../Button';
import { tv } from '../utils';

export const paginationItemStyles = tv({
  base: 'grid h-12 w-12 min-w-0 shrink-0 place-items-center rounded-full border-border-divider p-1 font-normal',
});

interface PaginationItemProps extends ButtonProps {
  href?: string;
}

const PaginationItem = ({ children, className, href, render, ...props }: PaginationItemProps) => {
  const link = href === undefined ? undefined : (
    <a href={href}>{typeof children === 'function' ? null : children}</a>
  );
  return (
    <Button
      variant='secondary'
      render={render ?? link}
      {...(render && { href })}
      className={(state) =>
        paginationItemStyles({
          className: typeof className === 'function' ? className(state) : className,
        })
      }
      {...props}
    >
      {children}
    </Button>
  );
};

export { PaginationItem };
