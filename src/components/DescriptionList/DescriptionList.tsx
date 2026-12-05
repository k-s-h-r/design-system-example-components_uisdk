import type { ComponentProps } from 'react';
import { tv } from '../utils';

const descriptionListStyles = tv({
  base: 'wrap-anywhere [&>dd+dt]:mt-2 [&>div+div]:mt-2',
});

const descriptionTermStyles = tv({
  base: 'font-bold',
});

const descriptionDetailsStyles = tv({
  base: 'ms-8',
});

export type DescriptionListProps = ComponentProps<'dl'>;

export function DescriptionList({ children, className, ...rest }: DescriptionListProps) {
  return (
    <dl {...rest} className={descriptionListStyles({ className })}>
      {children}
    </dl>
  );
}

export type DescriptionTermProps = ComponentProps<'dt'>;

export function DescriptionTerm({ className, ...rest }: DescriptionTermProps) {
  return <dt {...rest} className={descriptionTermStyles({ className })} />;
}

export type DescriptionDetailsProps = ComponentProps<'dd'>;

export function DescriptionDetails({ className, ...rest }: DescriptionDetailsProps) {
  return <dd {...rest} className={descriptionDetailsStyles({ className })} />;
}
