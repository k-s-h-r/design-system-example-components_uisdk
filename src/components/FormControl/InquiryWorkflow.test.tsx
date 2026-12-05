import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createAgent } from '@ui-sdk/react/agent';
import { afterEach, expect, it, vi } from 'vitest';
import { Example } from './InquiryWorkflow.stories';

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

const agent = createAgent();

Element.prototype.getAnimations ??= () => [];

it('retains answers when returning from review and shows progress through completion', async () => {
  render(Example.render());
  const name = screen.getByRole<HTMLInputElement>('textbox', { name: /氏名/ });
  const email = screen.getByRole<HTMLInputElement>('textbox', { name: /メールアドレス/ });
  const message = screen.getByRole<HTMLTextAreaElement>('textbox', { name: /お問い合わせ内容/ });

  const labels = agent
    .snapshot()
    .filter((entry) => !entry.offPage)
    .map((entry) => entry.label);
  expect(labels).toEqual(
    expect.arrayContaining([
      expect.stringContaining('氏名'),
      expect.stringContaining('メールアドレス'),
      expect.stringContaining('お問い合わせ内容'),
      '確認へ進む',
    ]),
  );

  await act(async () => {
    const result = await agent.act({
      steps: [
        { ref: '氏名', action: 'setValue', args: ['デジタル 太郎'] },
        { ref: 'メールアドレス', action: 'setValue', args: ['taro@example.com'] },
        { ref: 'お問い合わせ内容', action: 'setValue', args: ['資料の入手方法を教えてください。'] },
      ],
    });
    expect(result.ok, result.error?.message).toBe(true);
  });
  expect(name.value).toBe('デジタル 太郎');
  expect(email.value).toBe('taro@example.com');
  expect(message.value).toBe('資料の入手方法を教えてください。');

  fireEvent.click(screen.getByRole('button', { name: '確認へ進む' }));
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: '入力内容を確認' }));
  expect(screen.getByText('資料の入手方法を教えてください。')).toBeTruthy();
  fireEvent.click(screen.getByRole('tab', { name: '返信先' }));
  expect(screen.getByText('taro@example.com').closest('dd')).toBeTruthy();

  fireEvent.click(screen.getByRole('button', { name: '入力に戻る' }));
  expect(screen.getByRole<HTMLInputElement>('textbox', { name: /氏名/ }).value).toBe(
    'デジタル 太郎',
  );
  fireEvent.click(screen.getByRole('button', { name: '確認へ進む' }));
  vi.useFakeTimers();
  fireEvent.click(screen.getByRole('button', { name: '送信する' }));
  expect(screen.getByRole('progressbar', { name: '送信中' })).toBeTruthy();

  await act(async () => {
    await vi.runAllTimersAsync();
  });
  expect(document.activeElement).toBe(screen.getByRole('heading', { name: '送信完了' }));
  expect(screen.getByText('お問い合わせを受け付けました。')).toBeTruthy();
  expect(screen.queryByRole('progressbar')).toBeNull();
});
