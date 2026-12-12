import React from 'react';
import { Link, type LinkProps } from '../Link';
import { tv, twMerge } from '../utils';

export type BreadcrumbItemData = {
  id?: React.Key;
  label: React.ReactNode;
} & Omit<LinkProps, 'children' | 'className'>;

const defaultSeparator = (
  <svg
    className='mx-px inline-block size-3 align-middle text-solid-gray-900'
    width='12'
    height='12'
    viewBox='0 0 12 12'
    aria-hidden={true}
  >
    <path d='M4.5 11L4 10.5L8 6.5L4 2.5L4.5 2L9 6.5L4.5 11Z' fill='currentColor' />
  </svg>
);

export type BreadcrumbsLabelProps = React.ComponentProps<'span'>;

export function BreadcrumbsLabel(props: BreadcrumbsLabelProps) {
  const { children, className, ...rest } = props;

  return (
    <span className={twMerge('shrink-0', className)} {...rest}>
      {children}
    </span>
  );
}

export interface BreadcrumbsProps<T extends object = BreadcrumbItemData> extends Omit<
  React.ComponentProps<'nav'>,
  'children'
> {
  children?: React.ReactNode | ((item: T) => React.ReactElement<BreadcrumbProps>);
  items?: Iterable<T>;
  listClassName?: string;
  onAction?: (key: React.Key) => void;
}

function flattenBreadcrumbChildren(children: React.ReactNode, parentKey = ''): React.ReactNode[] {
  return React.Children.toArray(children).flatMap((child) => {
    if (!React.isValidElement<{ children?: React.ReactNode }>(child)) return [child];
    const key = `${parentKey}${child.key}`;
    if (child.type === React.Fragment)
      return flattenBreadcrumbChildren(child.props.children, `${key}/`);
    return [parentKey ? React.cloneElement(child, { key }) : child];
  });
}

export function Breadcrumbs<T extends object>({
  children,
  className,
  items,
  listClassName,
  onAction,
  ...props
}: BreadcrumbsProps<T>) {
  const allChildren =
    typeof children === 'function'
      ? Array.from(items ?? [], (item) => {
          const element = children(item);
          const id = element.props.id ?? (item as { id?: React.Key }).id;
          return React.cloneElement(element, { id, key: id ?? element.key });
        })
      : flattenBreadcrumbChildren(children);
  const breadcrumbs = allChildren.filter(
    (child): child is React.ReactElement<BreadcrumbProps> =>
      React.isValidElement(child) && child.type === Breadcrumb,
  );
  const otherChildren = allChildren.filter(
    (child) => !React.isValidElement(child) || child.type !== Breadcrumb,
  );

  return (
    <nav
      aria-label={props['aria-labelledby'] ? undefined : '現在位置'}
      className={twMerge('flex gap-x-1 text-std-16N-170 text-solid-gray-800', className)}
      {...props}
    >
      {otherChildren}
      <ol className={twMerge('min-w-0', listClassName)}>
        {breadcrumbs.map((child, index) =>
          React.cloneElement(child, {
            isCurrent: index === breadcrumbs.length - 1,
            onPress: () => {
              child.props.onPress?.();
              if (child.props.id != null) onAction?.(child.props.id);
            },
          }),
        )}
      </ol>
    </nav>
  );
}

const breadcrumbStyles = tv({
  base: ['wrap-break-word'],
  variants: {
    isCurrent: {
      true: '',
      false:
        'text-blue-1000 decoration-1 visited:text-blue-1000 hover:text-blue-900 active:text-orange-800 focus-visible:rounded-4',
    },
  },
});

export interface BreadcrumbProps extends Omit<LinkProps, 'className' | 'id'> {
  id?: React.Key;
  className?: string;
  isCurrent?: boolean;
  separator?: React.ReactNode;
  linkClassName?: LinkProps['className'];
}

export function Breadcrumb(props: BreadcrumbProps) {
  const {
    id,
    children,
    className,
    linkClassName,
    isCurrent = false,
    separator = defaultSeparator,
    ...linkProps
  } = props;

  return (
    <li id={id == null ? undefined : String(id)} className={twMerge('inline', className)}>
      {isCurrent ? (
        <span
          aria-current='page'
          className={breadcrumbStyles({ isCurrent, className: linkClassName })}
        >
          {children}
        </span>
      ) : (
        <>
          <Link
            {...linkProps}
            className={breadcrumbStyles({ isCurrent, className: linkClassName })}
          >
            {children}
          </Link>
          <span className="before:content-['_'] after:content-['_']" aria-hidden={true}>
            {separator}
          </span>
        </>
      )}
    </li>
  );
}
