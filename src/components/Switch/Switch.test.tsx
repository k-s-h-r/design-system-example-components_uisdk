import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { createAgent } from '@ui-sdk/react/agent';
import { afterEach, expect, it } from 'vitest';
import { CompactList } from './Switch.stories';
import { Switch } from './Switch';

afterEach(cleanup);

const agent = createAgent();

it('toggles from its visible label and keeps its accessible name', () => {
  render(
    <label>
      <Switch />
      一覧をコンパクト表示
    </label>,
  );

  const toggle = screen.getByRole('switch', { name: '一覧をコンパクト表示' });
  expect(toggle.getAttribute('aria-checked')).toBe('false');
  fireEvent.click(screen.getByText('一覧をコンパクト表示'));
  expect(toggle.getAttribute('aria-checked')).toBe('true');
  expect(screen.getByRole('switch', { name: '一覧をコンパクト表示' })).toBe(toggle);
});

it('reflects agent changes in the controlled list example', async () => {
  render(CompactList.render());
  const name = '一覧をコンパクト表示';
  const toggle = screen.getByRole('switch', { name });
  expect(agent.snapshot().find((entry) => !entry.offPage && entry.label === name)?.component).toBe(
    'switch',
  );

  await act(async () => {
    const result = await agent.act({ steps: [{ ref: name, action: 'toggle' }] });
    expect(result.ok, result.error?.message).toBe(true);
  });
  expect(toggle.getAttribute('aria-checked')).toBe('true');
  expect(screen.getByText('受付時間のお知らせ').classList.contains('py-1')).toBe(true);
});
