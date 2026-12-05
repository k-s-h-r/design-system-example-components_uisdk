import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, expect, it } from 'vitest';
import { ProgressIndicator } from '.';

afterEach(cleanup);

it('shows a visible label and exposes indeterminate progress without a numeric value', () => {
  render(<ProgressIndicator label='送信中' />);

  const progress = screen.getByRole('progressbar', { name: '送信中' });
  expect(progress.contains(screen.getByText('送信中'))).toBe(true);
  expect(progress.getAttribute('aria-valuenow')).toBeNull();
  expect(progress.getAttribute('aria-valuetext')).toBeNull();
});

it.each([
  'linear',
  'circle',
] as const)('updates the %s indicator with the current progress', (variant) => {
  const { rerender } = render(
    <ProgressIndicator label='アップロード中' value={0} max={5} variant={variant} />,
  );

  const progress = screen.getByRole('progressbar', { name: 'アップロード中' });
  expect(progress.getAttribute('aria-valuenow')).toBe('0');
  expect(progress.getAttribute('aria-valuemax')).toBe('5');
  expect(screen.getByText('0%')).toBeTruthy();

  rerender(<ProgressIndicator label='アップロード中' value={3} max={5} variant={variant} />);

  expect(progress.getAttribute('aria-valuenow')).toBe('3');
  expect(screen.getByText('60%')).toBeTruthy();

  rerender(<ProgressIndicator label='アップロード中' variant={variant} />);

  expect(progress.getAttribute('aria-valuenow')).toBeNull();
  expect(screen.queryByText('60%')).toBeNull();
});
