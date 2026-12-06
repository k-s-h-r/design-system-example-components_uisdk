import type { ComponentProps, ReactNode } from 'react';
import { twMerge } from '../utils';

export interface ImageProps extends Omit<ComponentProps<'img'>, 'alt' | 'children'> {
  alt: string;
  caption?: ReactNode;
  figureClassName?: string;
}

export function Image({ alt, caption, className, figureClassName, ...props }: ImageProps) {
  const image = (
    <img {...props} alt={alt} className={twMerge('block h-auto max-w-full', className)} />
  );

  if (caption == null) return image;

  return (
    <figure className={twMerge('grid w-fit max-w-full gap-2', figureClassName)}>
      {image}
      <figcaption className='text-std-16N-170 text-solid-gray-800'>{caption}</figcaption>
    </figure>
  );
}
