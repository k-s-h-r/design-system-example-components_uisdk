import { cleanup, render, screen, waitFor } from '@testing-library/react';
import { createAgent } from '@ui-sdk/react/agent';
import { afterEach, expect, it } from 'vitest';
import { Example } from './FormSample.stories';

afterEach(cleanup);

const agent = createAgent();

it('connects the inquiry labels, description, required state and field controls', () => {
  render(Example.render());
  const name = screen.getByRole<HTMLInputElement>('textbox', { name: /氏名/ });
  expect(name.required).toBe(true);
  expect(name.name).toBe('name');
  expect(name.getAttribute('aria-describedby')).toBe(screen.getByText('例：デジタル 太郎').id);
  expect(screen.getByRole<HTMLSelectElement>('combobox', { name: /都道府県/ }).required).toBe(true);
  expect(screen.getByRole('radiogroup', { name: /返信方法/ })).toBeTruthy();
});

it('lets UI SDK find and fill the named text fields', async () => {
  render(Example.render());
  const fields = agent.snapshot().filter((entry) => !entry.offPage && entry.component === 'input');

  expect(fields.map((entry) => entry.label)).toEqual([
    expect.stringContaining('氏名'),
    expect.stringContaining('メールアドレス'),
    '希望日 年',
    '希望日 月',
    '希望日 日',
  ]);

  const result = await waitFor(() =>
    agent.act({
      steps: [
        { ref: '氏名', action: 'setValue', args: ['デジタル 太郎'] },
        { ref: 'メールアドレス', action: 'setValue', args: ['example@example.com'] },
        { ref: '希望日 年', action: 'setValue', args: ['2027'] },
        { ref: '希望日 月', action: 'setValue', args: ['4'] },
        { ref: '希望日 日', action: 'setValue', args: ['1'] },
      ],
    }),
  );
  expect(result.ok, result.error?.message).toBe(true);
  expect(screen.getByRole<HTMLInputElement>('textbox', { name: /氏名/ }).value).toBe(
    'デジタル 太郎',
  );
  const date = screen.getByRole<HTMLInputElement>('textbox', { name: '希望日 年' });
  expect(new FormData(date.form).getAll('date')).toEqual(['2027-04-01']);
});
