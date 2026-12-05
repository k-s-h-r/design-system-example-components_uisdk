'use client';

import {
  Progress,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
  ProgressIndicator as SdkProgressIndicator,
} from '@ui-sdk/react/progress';
import { tv } from '../utils';
import './ProgressIndicator.css';

const progressStyles = tv({
  base: 'inline-flex max-w-full items-center justify-center text-std-16N-170 text-solid-gray-900',
  variants: {
    variant: {
      hourglass: 'gap-2',
      linear: 'w-60 flex-col gap-4',
      circle: 'flex-col gap-4',
    },
  },
});

export interface ProgressIndicatorProps {
  label: string;
  value?: number;
  max?: number;
  variant?: 'hourglass' | 'linear' | 'circle';
  id?: string;
  className?: string;
}

function Hourglass() {
  return (
    <svg
      aria-hidden='true'
      className='size-6 shrink-0 text-blue-1200 forced-colors:text-[CanvasText]'
      viewBox='0 0 24 24'
      fill='currentColor'
    >
      <path d='M9 6c0 1.8 1.1 5 3.5 5S16 7.4 16 6H9ZM8 21h9c0-1-.5-2.2-.5-2.2l-4-1.8-4 1.8S8 20 8 21Z' />
      <path
        d='M4 1.5h17m-17 21h17M6 1.5C6 5.1 7.6 12 12.5 12S18.9 5 19 1.5M19 22.5c.3-3.7-2.2-10.5-6.5-10.5S5.7 18.8 6 22.5'
        fill='none'
        stroke='currentColor'
      />
      <circle cx='12.5' cy='13.5' r='.5' />
      <circle cx='12.5' cy='15.5' r='.5' />
    </svg>
  );
}

function CircularTrack() {
  return (
    <ProgressTrack aria-hidden='true'>
      {({ percent }) => (
        <svg
          aria-hidden='true'
          className='size-12 text-blue-1200 forced-colors:text-[CanvasText] forced-colors:[forced-color-adjust:none]'
          viewBox='0 0 48 48'
          fill='none'
          stroke='currentColor'
        >
          <circle
            className='text-blue-100 forced-colors:text-[Canvas]'
            cx='24'
            cy='24'
            r='22'
            strokeWidth='4'
          />
          <g className={percent === null ? 'origin-center motion-safe:animate-spin' : undefined}>
            <circle
              className='origin-center -rotate-90'
              cx='24'
              cy='24'
              r='22'
              strokeWidth='4'
              pathLength='100'
              strokeDasharray='100'
              strokeDashoffset={100 - (percent ?? 35)}
            />
          </g>
          <circle cx='24' cy='24' r='23.5' />
        </svg>
      )}
    </ProgressTrack>
  );
}

function LinearTrack() {
  return (
    <ProgressTrack
      aria-hidden='true'
      className='h-1 w-full overflow-hidden border-b border-blue-1200 bg-blue-100 forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:[forced-color-adjust:none]'
    >
      <SdkProgressIndicator className='h-full bg-blue-1200 data-indeterminate:w-[35%] forced-colors:bg-[CanvasText] motion-safe:data-indeterminate:[animation:dads-progress-indicator-loop_4s_linear_infinite] rtl:[--dads-progress-indicator-direction:-1]' />
    </ProgressTrack>
  );
}

export function ProgressIndicator({
  label,
  value,
  max = 100,
  variant,
  id,
  className,
}: ProgressIndicatorProps) {
  const progress = value !== undefined && Number.isFinite(value) ? value : null;
  const visualVariant = variant ?? (progress === null ? 'hourglass' : 'linear');

  return (
    <Progress
      id={id}
      value={progress}
      max={Number.isFinite(max) && max > 0 ? max : 100}
      className={progressStyles({ variant: visualVariant, className })}
    >
      {visualVariant === 'hourglass' && <Hourglass />}
      {visualVariant === 'linear' && <LinearTrack />}
      {visualVariant === 'circle' && <CircularTrack />}
      <span>
        <ProgressLabel>{label}</ProgressLabel>
        {progress !== null && (
          <>
            {' '}
            <ProgressValue className='tabular-nums' />
          </>
        )}
      </span>
    </Progress>
  );
}
