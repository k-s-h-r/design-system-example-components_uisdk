import { twMerge } from 'cn';
import React from 'react';
import { Link, type LinkProps } from '../Link';
import { tv } from '../utils';

export type BreadcrumbItemData = {
  id?: React.Key;
  label: React.ReactNode;
} & Omit<LinkProps, 'children' | 'className'>;

const defaultSeparator = (
  <svg width='16' height='16' viewBox='0 0 16 16' fill='none' aria-hidden={true}>
    <path
      d='M6.71 11.96L6 11.25L9.27 7.98L6 4.71L6.71 4L10.69 7.98L6.71 11.96Z'
      fill='currentColor'
    />
  </svg>
);

export type BreadcrumbsLabelProps = React.ComponentProps<'span'>;

export function BreadcrumbsLabel(props: BreadcrumbsLabelProps) {
  const { children, className, ...rest } = props;

  return (
    <span className={className} {...rest}>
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
    <nav aria-label={props['aria-labelledby'] ? undefined : '現在位置'} {...props}>
      {otherChildren}
      <ol className={twMerge('inline', listClassName)}>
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
      false: 'text-blue-1000',
    },
  },
  defaultVariants: {},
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
          <span className='mx-2 inline-block align-middle' aria-hidden={true}>
            {separator}
          </span>
        </>
      )}
    </li>
  );
}
