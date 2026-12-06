import type { ComponentProps, ReactNode } from 'react';
import { tv } from '../utils';

const stepNavigationStyles = tv({
  base: [
    'isolate flex list-none p-1.5 text-solid-gray-800 text-std-16N-170 wrap-anywhere',
    '[--step-center:calc(var(--step-diameter)/2+var(--step-inset))] [--step-marker-width:calc(2*var(--step-center))] [--step-text-indent:calc(var(--step-marker-width)+1rem)]',
  ],
  variants: {
    orientation: {
      responsive: 'flex-col desktop:flex-row desktop:overflow-x-auto',
      horizontal: 'flex-row overflow-x-auto',
      vertical: 'flex-col',
    },
    size: {
      normal:
        '[--step-diameter:2.75rem] [--step-inset:0.25rem] [--step-title-gap:1.5rem] [--step-description-gap:0.5rem] [--step-outline-width:2px]',
      small:
        '[--step-diameter:2rem] [--step-inset:0.1875rem] [--step-title-gap:1rem] [--step-description-gap:0.25rem] [--step-outline-width:1px]',
    },
    numbersOnly: {
      true: '[--step-default-min-width:var(--step-marker-width)]',
      false: '[--step-default-min-width:10rem]',
    },
  },
});

const stepStyles = tv({
  base: 'relative min-w-0 after:pointer-events-none after:absolute after:-z-10 after:top-(--step-center) after:border-solid-gray-800 last:after:hidden',
  variants: {
    orientation: {
      responsive: [
        'pb-6 last:pb-0 after:inset-s-(--step-center) after:h-full after:border-s',
        'desktop:flex-1 desktop:min-w-[var(--step-min-width,var(--step-default-min-width))] desktop:px-3 desktop:pb-0 desktop:text-center',
        'desktop:after:inset-s-1/2 desktop:after:h-0 desktop:after:w-full desktop:after:border-s-0 desktop:after:border-t',
      ],
      horizontal:
        'flex-1 min-w-[var(--step-min-width,var(--step-default-min-width))] px-3 text-center after:inset-s-1/2 after:w-full after:border-t',
      vertical: 'pb-6 last:pb-0 after:inset-s-(--step-center) after:h-full after:border-s',
    },
    hasNotice: {
      true: 'min-h-[calc(var(--step-marker-width)+1.5rem)] [--step-title-gap:1.5rem]',
    },
  },
});

const headerStyles = tv({
  base: 'flex w-full text-pretty',
  variants: {
    orientation: {
      responsive:
        'items-start gap-4 desktop:flex-col desktop:items-center desktop:gap-(--step-title-gap)',
      horizontal: 'flex-col items-center gap-(--step-title-gap)',
      vertical: 'items-start gap-4',
    },
    interactive: {
      true: 'group/step-link focus-visible:outline-none',
    },
  },
});

const stepTitleStyles = tv({
  base: 'min-w-0',
  variants: {
    size: { normal: 'text-std-18B-160', small: 'text-std-16B-170' },
    orientation: {
      responsive: 'py-[calc(var(--step-center)-0.5lh)] desktop:py-0',
      horizontal: '',
      vertical: 'py-[calc(var(--step-center)-0.5lh)]',
    },
  },
});

const descriptionStyles = tv({
  variants: {
    orientation: {
      responsive:
        'ms-(--step-text-indent) mt-[calc(var(--step-description-gap)-var(--step-center)+0.875rem)] desktop:ms-0 desktop:mt-(--step-description-gap)',
      horizontal: 'mt-(--step-description-gap)',
      vertical:
        'ms-(--step-text-indent) mt-[calc(var(--step-description-gap)-var(--step-center)+0.875rem)]',
    },
  },
});

const stepNumberStyles = tv({
  base: [
    'relative m-(--step-inset) grid h-(--step-diameter) min-w-(--step-diameter) shrink-0 place-items-center rounded-full border-current bg-white px-0.5 pb-0.5',
    'group-focus-visible/step-link:outline-solid group-focus-visible/step-link:outline-4! group-focus-visible/step-link:outline-offset-2 group-focus-visible/step-link:outline-black! group-focus-visible/step-link:ring-2 group-focus-visible/step-link:ring-yellow-300',
    'forced-colors:group-focus-visible/step-link:outline-[Highlight]!',
  ],
  variants: {
    size: { normal: 'border-2 text-std-20B-150', small: 'border text-std-16B-170' },
    status: {
      upcoming: '',
      completed: 'bg-solid-gray-50',
      reached: [
        'border-solid-gray-800 bg-solid-gray-800 text-white',
        'forced-colors:border-[CanvasText] forced-colors:bg-[CanvasText] forced-colors:text-[Canvas] forced-colors:forced-color-adjust-none',
      ],
      editing: '',
      error: 'text-error-1',
      skipped: 'border border-dashed',
    },
    current: {
      true: 'outline-solid outline-offset-2 outline-solid-gray-800 [outline-width:var(--step-outline-width)] ring-2 ring-white forced-colors:outline-[CanvasText]',
    },
  },
});

const badgeStyles = tv({
  base: 'absolute start-[calc(50%+var(--step-badge-start)+var(--step-badge-shift,0px))] top-[calc(var(--step-badge-top)+var(--step-badge-shift,0px))] rounded-full bg-white',
  variants: {
    size: {
      normal: 'size-6 [--step-badge-start:0.375rem] [--step-badge-top:-0.625rem]',
      small: 'size-5 [--step-badge-start:0.25rem] [--step-badge-top:-0.5625rem]',
    },
    current: { true: '[--step-badge-shift:var(--step-inset)]' },
  },
});

const stepLinkTextStyles =
  'underline decoration-1 underline-offset-3 group-hover/step-link:decoration-3';

export type StepNavigationStatus =
  | 'upcoming'
  | 'reached'
  | 'completed'
  | 'editing'
  | 'error'
  | 'skipped';

export interface StepNavigationStep {
  id: string;
  label?: ReactNode;
  description?: ReactNode;
  status?: StepNavigationStatus;
  href?: string;
}

export interface StepNavigationProps extends Omit<
  ComponentProps<'ol'>,
  'children' | 'start' | 'reversed' | 'type'
> {
  steps: readonly StepNavigationStep[];
  currentStep?: string;
  orientation?: 'responsive' | 'horizontal' | 'vertical';
  size?: 'normal' | 'small';
}

function StepBadge({
  status,
  size,
  current,
}: {
  status: StepNavigationStatus;
  size: NonNullable<StepNavigationProps['size']>;
  current: boolean;
}) {
  if (status !== 'completed' && status !== 'editing' && status !== 'error') return null;

  return (
    <svg aria-hidden='true' className={badgeStyles({ size, current })} viewBox='0 0 24 24'>
      {status === 'completed' && (
        <>
          <circle
            cx='12'
            cy='12'
            r='12'
            className='fill-solid-gray-600 forced-colors:fill-[CanvasText]'
          />
          <path
            className='fill-white forced-colors:fill-[Canvas]'
            d='m10 17.5-5.5-5.4L6 10.6l4 4 8.3-8.1 1.5 1.5Z'
          />
        </>
      )}
      {status === 'editing' && (
        <path
          d='M11 5H5v14h14v-6M9 15l1-4 8-8 3 3-8 8-4 1Zm7-10 3 3'
          className='fill-none stroke-solid-gray-800 forced-colors:stroke-[CanvasText]'
          strokeWidth='2'
          strokeLinejoin='round'
        />
      )}
      {status === 'error' && (
        <path
          d='M12 3 2 20h20L12 3Zm0 6v5m0 3v1'
          className='fill-none stroke-error-1 forced-colors:stroke-[CanvasText]'
          strokeWidth='2'
          strokeLinejoin='round'
        />
      )}
    </svg>
  );
}

export function StepNavigation({
  steps,
  currentStep,
  orientation = 'responsive',
  size = 'normal',
  className,
  ...rest
}: StepNavigationProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);
  const numbersOnly = steps.every(({ label, description }) => label == null && description == null);
  const listClassName = stepNavigationStyles({ orientation, size, numbersOnly, className });

  return (
    // oxlint-disable-next-line jsx-a11y/no-redundant-roles -- Safari suppresses list semantics when markers are hidden.
    <ol {...rest} role='list' className={listClassName}>
      {steps.map(({ id, label, description, status, href }, index) => {
        const isCurrent = index === currentIndex;
        const state =
          status ?? (isCurrent ? 'reached' : index < currentIndex ? 'completed' : 'upcoming');
        const notice = state === 'editing' ? '編集中' : state === 'error' ? 'エラー' : null;
        const interactive = href !== undefined;
        const linkTextClassName = interactive ? stepLinkTextStyles : undefined;
        const headerClassName = headerStyles({ orientation, interactive });
        const header = (
          <>
            <span className={stepNumberStyles({ size, status: state, current: isCurrent })}>
              <span className={linkTextClassName}>
                <span className='sr-only'>ステップ</span>
                {index + 1}
              </span>
              <StepBadge status={state} size={size} current={isCurrent} />
              {state === 'completed' && <span className='sr-only'>（完了）</span>}
              {state === 'skipped' && <span className='sr-only'>（スキップ）</span>}
              {state === 'reached' && !isCurrent && <span className='sr-only'>（到達済み）</span>}
              {notice && (
                <span className='absolute start-1/2 top-[calc(100%+0.5rem)] -translate-x-1/2 whitespace-nowrap bg-white text-dns-14N-120'>
                  {notice}
                </span>
              )}
            </span>
            {label != null && (
              <span
                className={stepTitleStyles({ orientation, size, className: linkTextClassName })}
              >
                {label}
              </span>
            )}
          </>
        );

        return (
          <li
            key={id}
            aria-current={isCurrent ? 'step' : undefined}
            data-status={state}
            className={stepStyles({ orientation, hasNotice: notice !== null })}
          >
            {href === undefined ? (
              <span className={headerClassName}>{header}</span>
            ) : (
              <a className={headerClassName} href={href}>
                {header}
              </a>
            )}
            {description != null && (
              <div className={descriptionStyles({ orientation })}>{description}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
