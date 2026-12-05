import type { ComponentProps, ReactNode } from 'react';
import { tv } from '../utils';

const stepNavigationStyles = tv({
  base: 'isolate flex list-none flex-col p-1 text-solid-gray-800 text-std-16N-170 wrap-anywhere desktop:flex-row',
});

const stepStyles = tv({
  base: [
    'relative grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 pb-6 last:pb-0',
    'after:absolute after:-z-10 after:inset-s-5.5 after:top-5.5 after:h-full after:border-s after:border-solid-gray-800 last:after:hidden',
    'desktop:flex desktop:min-w-0 desktop:flex-1 desktop:flex-col desktop:items-center desktop:gap-6 desktop:px-2 desktop:pb-0 desktop:text-center',
    'desktop:after:inset-s-1/2 desktop:after:h-0 desktop:after:w-full desktop:after:border-s-0 desktop:after:border-t',
  ],
});

const stepNumberStyles = tv({
  base: 'relative grid size-11 shrink-0 place-items-center rounded-full border-2 border-current bg-white text-std-20B-150',
  variants: {
    status: {
      completed: 'bg-solid-gray-50',
      current: [
        'border-solid-gray-800 bg-solid-gray-800 text-white outline-2 outline-offset-2 outline-solid-gray-800',
        'forced-colors:border-[CanvasText] forced-colors:bg-[CanvasText] forced-colors:text-[Canvas] forced-colors:outline-[CanvasText] forced-colors:[forced-color-adjust:none]',
      ],
    },
  },
});

export interface StepNavigationStep {
  id: string;
  label: ReactNode;
  description?: ReactNode;
}

export interface StepNavigationProps
  extends Omit<ComponentProps<'ol'>, 'children' | 'start' | 'reversed' | 'type'> {
  steps: readonly StepNavigationStep[];
  currentStep: string;
}

export function StepNavigation({ steps, currentStep, className, ...rest }: StepNavigationProps) {
  const currentIndex = steps.findIndex((step) => step.id === currentStep);

  return (
    // oxlint-disable-next-line jsx-a11y/no-redundant-roles -- Safari suppresses list semantics when markers are hidden.
    <ol {...rest} role='list' className={stepNavigationStyles({ className })}>
      {steps.map(({ id, label, description }, index) => {
        const isCurrent = index === currentIndex;
        const isCompleted = index < currentIndex;
        const status = isCurrent ? 'current' : isCompleted ? 'completed' : undefined;

        return (
          <li key={id} aria-current={isCurrent ? 'step' : undefined} className={stepStyles()}>
            <span className={stepNumberStyles({ status })}>
              <span className='sr-only'>ステップ</span>
              {index + 1}
              {isCompleted && (
                <svg
                  aria-hidden='true'
                  className='absolute -end-1.5 -top-1.5 size-6'
                  viewBox='0 0 24 24'
                >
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
                </svg>
              )}
            </span>
            <div className='pt-2 desktop:pt-0'>
              <div className='text-std-18B-160'>
                {label}
                {isCompleted && <span className='sr-only'>（完了）</span>}
              </div>
              {description != null && <div className='mt-2'>{description}</div>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
