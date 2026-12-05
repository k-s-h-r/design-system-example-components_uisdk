import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { StepNavigation, type StepNavigationStep } from './StepNavigation';

const steps: readonly StepNavigationStep[] = [
  { id: 'details', label: '入力' },
  { id: 'review', label: '確認', description: '申請内容を確認します。' },
  { id: 'submit', label: '送信' },
];

afterEach(cleanup);

describe('StepNavigation', () => {
  it('marks the current step by id and describes only earlier steps as completed', () => {
    const { rerender } = render(
      <StepNavigation aria-label='申請手続き' steps={steps} currentStep='review' />,
    );

    const list = screen.getByRole('list', { name: '申請手続き' });
    expect(list.tagName).toBe('OL');

    const [details, review, submit] = within(list).getAllByRole('listitem');
    expect(within(details).getByText('入力')).toBeTruthy();
    expect(within(details).getByText('（完了）')).toBeTruthy();
    expect(details.getAttribute('aria-current')).toBeNull();
    expect(within(review).getByText('申請内容を確認します。')).toBeTruthy();
    expect(review.getAttribute('aria-current')).toBe('step');
    expect(within(review).queryByText('（完了）')).toBeNull();
    expect(submit.getAttribute('aria-current')).toBeNull();
    expect(within(submit).queryByText('（完了）')).toBeNull();

    rerender(<StepNavigation aria-label='申請手続き' steps={steps} currentStep='submit' />);
    expect(review.getAttribute('aria-current')).toBeNull();
    expect(within(review).getByText('（完了）')).toBeTruthy();
    expect(submit.getAttribute('aria-current')).toBe('step');
  });

  it('leaves every step upcoming when the current id is absent', () => {
    render(<StepNavigation steps={steps} currentStep='unknown' />);

    for (const step of screen.getAllByRole('listitem')) {
      expect(step.getAttribute('aria-current')).toBeNull();
      expect(within(step).queryByText('（完了）')).toBeNull();
    }
  });
});
