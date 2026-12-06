'use client';

import {
  CarouselContent,
  CarouselIndicator,
  CarouselIndicatorGroup,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselViewport,
  Carousel as SdkCarousel,
} from '@ui-sdk/react/carousel';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@ui-sdk/react/collapsible';
import type { ComponentProps } from 'react';
import { buttonStyles } from '../Button';
import { tv } from '../utils';

const focusRing =
  'focus-visible:outline-4 focus-visible:outline-black focus-visible:outline-offset-2 focus-visible:ring-2 focus-visible:ring-yellow-300';

const rootStyles = tv({ base: '@container/carousel text-solid-gray-800' });
const trackStyles = tv({
  base: 'flex',
  variants: { expanded: { true: 'invisible absolute inset-x-0 top-0' } },
});
const mediaStyles = tv({
  base: 'block aspect-2/1 w-full bg-solid-gray-50 object-cover',
});
const mediaLinkStyles = tv({
  base: 'block focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-yellow-300',
});
const indicatorStyles = tv({
  base: [
    focusRing,
    'relative grid size-11 cursor-pointer place-items-center rounded-full font-bold text-solid-gray-800',
    'before:absolute before:inset-1 before:rounded-full before:border-2 before:border-current',
    'hover:bg-solid-gray-100 data-selected:bg-solid-gray-800 data-selected:text-white',
    'data-selected:before:border-white forced-colors:data-selected:outline forced-colors:data-selected:outline-[Highlight]',
  ],
});
const previousNextClass = buttonStyles({
  variant: 'secondary',
  className: 'size-11 min-h-11 min-w-11 p-0',
});

export interface CarouselSlide {
  id: string;
  src: string;
  alt: string;
  href?: string;
}

export interface CarouselProps extends Omit<ComponentProps<'div'>, 'children'> {
  label: string;
  slides: readonly CarouselSlide[];
}

function SlideImage({ slide }: { slide: CarouselSlide }) {
  const image = <img alt={slide.alt} className={mediaStyles()} src={slide.src} />;

  return slide.href ? (
    <a className={mediaLinkStyles()} href={slide.href}>
      {image}
    </a>
  ) : (
    image
  );
}

function Chevron({ direction }: { direction: 'left' | 'right' | 'down' }) {
  return (
    <svg
      aria-hidden='true'
      className={direction === 'left' ? 'rotate-90' : direction === 'right' ? '-rotate-90' : ''}
      fill='none'
      height='16'
      viewBox='0 0 16 16'
      width='16'
    >
      <path d='M3 6l5 5 5-5' stroke='currentColor' strokeWidth='1.5' />
    </svg>
  );
}

export function Carousel({ className, label, slides, ...props }: CarouselProps) {
  const first = slides[0];
  if (!first) return null;
  if (slides.length === 1) {
    return (
      <div {...props} className={rootStyles({ className })}>
        <SlideImage slide={first} />
      </div>
    );
  }

  return (
    <Collapsible {...props} className={rootStyles({ className })}>
      {({ open }) => (
        <SdkCarousel aria-label={label} loop playing={false}>
          {({ page }) => {
            const next = slides[page % slides.length];

            return (
              <>
                <div className='relative'>
                  <div
                    aria-hidden={open || undefined}
                    className={trackStyles({ expanded: open })}
                    inert={open}
                  >
                    <CarouselViewport className={`${focusRing} min-w-0 flex-1 scrollbar-none`}>
                      <CarouselContent className='flex'>
                        {slides.map((slide, index) => (
                          <CarouselItem
                            aria-label={`${index + 1} / ${slides.length}`}
                            className='basis-full'
                            key={slide.id}
                          >
                            <SlideImage slide={slide} />
                          </CarouselItem>
                        ))}
                      </CarouselContent>
                    </CarouselViewport>
                    <CarouselNext
                      className={`${focusRing} relative isolate hidden w-1/4 shrink-0 cursor-pointer flex-col items-center justify-center gap-3 overflow-clip bg-solid-gray-800 p-5 font-bold text-white hover:underline @min-[64rem]/carousel:flex`}
                    >
                      <img
                        alt=''
                        className='pointer-events-none absolute inset-0 -z-10 size-full scale-110 object-cover opacity-35 blur-xl forced-colors:hidden'
                        src={next.src}
                      />
                      <img
                        alt=''
                        className='w-full border-2 border-white object-cover'
                        src={next.src}
                      />
                      <span className='flex items-center gap-2'>
                        次のスライド <Chevron direction='right' />
                      </span>
                    </CarouselNext>
                  </div>
                  {open && <SlideImage slide={slides[page - 1] ?? first} />}
                </div>
                <div className='flex flex-wrap items-center gap-x-4 gap-y-2 py-3'>
                  {!open && (
                    <div className='flex items-center gap-2 @min-[64rem]/carousel:hidden'>
                      <CarouselPrevious aria-label='前のスライド' className={previousNextClass}>
                        <Chevron direction='left' />
                      </CarouselPrevious>
                      <span aria-hidden='true' className='tabular-nums'>
                        {page} / {slides.length}
                      </span>
                      <span className='sr-only'>
                        {slides.length}枚中{page}枚目
                      </span>
                      <CarouselNext aria-label='次のスライド' className={previousNextClass}>
                        <Chevron direction='right' />
                      </CarouselNext>
                    </div>
                  )}
                  <CollapsibleTrigger
                    className={buttonStyles({
                      variant: 'secondary',
                      className: 'order-1 gap-2 @min-[64rem]/carousel:order-0',
                    })}
                  >
                    すべてのスライド
                    <span className={open ? 'rotate-180' : undefined}>
                      <Chevron direction='down' />
                    </span>
                  </CollapsibleTrigger>
                  {!open && (
                    <CarouselIndicatorGroup
                      aria-label='スライドを選ぶ'
                      className='hidden flex-wrap items-center gap-2 @min-[64rem]/carousel:flex'
                    >
                      {slides.map((slide, index) => (
                        <CarouselIndicator
                          aria-label={`スライド${index + 1}`}
                          className={indicatorStyles()}
                          key={slide.id}
                          page={index + 1}
                        >
                          {index + 1}
                        </CarouselIndicator>
                      ))}
                    </CarouselIndicatorGroup>
                  )}
                </div>
                <CollapsiblePanel>
                  <ol className='grid list-decimal gap-4 marker:text-transparent @min-[64rem]/carousel:ps-12'>
                    {slides.map((slide, index) =>
                      index === page - 1 ? null : (
                        <li className='relative' key={slide.id} value={index + 1}>
                          <span
                            aria-hidden='true'
                            className='absolute inset-e-full me-3 hidden size-8 place-items-center rounded-full border-2 border-current font-bold @min-[64rem]/carousel:grid'
                          >
                            {index + 1}
                          </span>
                          <SlideImage slide={slide} />
                        </li>
                      ),
                    )}
                  </ol>
                </CollapsiblePanel>
              </>
            );
          }}
        </SdkCarousel>
      )}
    </Collapsible>
  );
}
