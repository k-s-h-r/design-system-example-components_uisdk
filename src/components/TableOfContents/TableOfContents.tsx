import { type ComponentProps, useId } from 'react';
import { Heading, type HeadingLevel, HeadingTitle } from '../Heading';
import { Link } from '../Link';
import { Ul } from '../List';
import { twMerge } from '../utils';

export interface TableOfContentsEntry {
  id: string;
  label: string;
  children?: readonly TableOfContentsEntry[];
}

export interface TableOfContentsProps extends Omit<ComponentProps<'nav'>, 'children'> {
  items: readonly TableOfContentsEntry[];
  headingLevel?: HeadingLevel;
}

function ContentsList({
  items,
  nested,
}: {
  items: readonly TableOfContentsEntry[];
  nested?: boolean;
}) {
  return (
    <Ul className={twMerge('space-y-2 text-std-16N-170', nested && 'mt-2')}>
      {items.map(({ id, label, children }) => (
        <li key={id}>
          <Link href={`#${encodeURIComponent(id)}`}>{label}</Link>
          {Boolean(children?.length) && <ContentsList items={children} nested />}
        </li>
      ))}
    </Ul>
  );
}

export function TableOfContents({
  items,
  headingLevel = 'h2',
  className,
  ...props
}: TableOfContentsProps) {
  const headingId = useId();

  return (
    <nav
      {...props}
      aria-labelledby={headingId}
      className={twMerge(
        'grid gap-3 border border-dashed border-solid-gray-600 p-4 sm:p-6',
        className,
      )}
    >
      <Heading size='18'>
        <HeadingTitle id={headingId} level={headingLevel}>
          このページの目次
        </HeadingTitle>
      </Heading>
      <ContentsList items={items} />
    </nav>
  );
}
