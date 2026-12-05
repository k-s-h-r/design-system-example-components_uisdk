import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { createAgent } from '@ui-sdk/react/agent';
import { afterEach, expect, it } from 'vitest';
import { Tabs, TabsList, TabsPanel, type TabsProps, TabsTab } from '.';

afterEach(cleanup);

const agent = createAgent();

Element.prototype.getAnimations ??= () => [];

function renderTabs(props?: TabsProps) {
  render(
    <Tabs defaultValue='overview' {...props}>
      <TabsList aria-label='Guide'>
        <TabsTab value='overview'>Overview</TabsTab>
        <TabsTab value='schedule'>Schedule</TabsTab>
        <TabsTab value='application'>Application</TabsTab>
      </TabsList>
      <TabsPanel value='overview'>Course overview</TabsPanel>
      <TabsPanel value='schedule'>Course dates</TabsPanel>
      <TabsPanel value='application'>How to apply</TabsPanel>
    </Tabs>,
  );
}

it('automatically selects with horizontal arrows, Home and End and stops at both ends', async () => {
  renderTabs();

  const overview = screen.getByRole('tab', { name: 'Overview', selected: true });
  const schedule = screen.getByRole('tab', { name: 'Schedule' });
  const application = screen.getByRole('tab', { name: 'Application' });
  overview.focus();
  fireEvent.keyDown(overview, { key: 'ArrowLeft' });
  expect(document.activeElement).toBe(overview);

  fireEvent.keyDown(overview, { key: 'ArrowRight' });
  expect(document.activeElement).toBe(schedule);
  expect((await screen.findByRole('tabpanel', { name: 'Schedule' })).textContent).toBe(
    'Course dates',
  );

  fireEvent.keyDown(schedule, { key: 'End' });
  expect(document.activeElement).toBe(application);
  expect(await screen.findByRole('tab', { selected: true, name: 'Application' })).toBe(application);
  fireEvent.keyDown(application, { key: 'ArrowRight' });
  expect(document.activeElement).toBe(application);
  expect(screen.getByRole('tab', { selected: true })).toBe(application);

  fireEvent.keyDown(application, { key: 'Home' });
  expect(document.activeElement).toBe(overview);
  expect(await screen.findByRole('tab', { selected: true, name: 'Overview' })).toBe(overview);
});

it('uses vertical arrows to move focus and switch panels', async () => {
  renderTabs({ orientation: 'vertical' });

  const list = screen.getByRole('tablist', { name: 'Guide' });
  expect(list.getAttribute('aria-orientation')).toBe('vertical');

  const overview = screen.getByRole('tab', { name: 'Overview', selected: true });
  const schedule = screen.getByRole('tab', { name: 'Schedule' });
  overview.focus();

  fireEvent.keyDown(overview, { key: 'ArrowRight' });
  fireEvent.keyDown(overview, { key: 'ArrowUp' });
  expect(document.activeElement).toBe(overview);

  fireEvent.keyDown(overview, { key: 'ArrowDown' });
  expect(document.activeElement).toBe(schedule);
  expect((await screen.findByRole('tabpanel', { name: 'Schedule' })).textContent).toBe(
    'Course dates',
  );

  fireEvent.keyDown(schedule, { key: 'ArrowUp' });
  expect(document.activeElement).toBe(overview);
  expect(await screen.findByRole('tab', { name: 'Overview', selected: true })).toBe(overview);
});

it('lets an agent select a vertical tab by its label', async () => {
  renderTabs({ orientation: 'vertical' });

  expect(
    agent.snapshot().find((entry) => !entry.offPage && entry.label === 'Guide')?.component,
  ).toBe('tabs');
  await act(async () => {
    const result = await agent.act({
      steps: [{ ref: 'Guide', action: 'setValue', args: ['Application'] }],
    });
    expect(result.ok, result.error?.message).toBe(true);
  });
  expect((await screen.findByRole('tabpanel', { name: 'Application' })).textContent).toBe(
    'How to apply',
  );
});

it('keeps inactive panels hidden and linked to their tabs', async () => {
  renderTabs({ defaultValue: 'schedule' });

  const schedule = screen.getByRole('tab', { name: 'Schedule', selected: true });
  const panel = screen.getByRole('tabpanel', { name: 'Schedule' });
  expect(screen.getByRole('tablist', { name: 'Guide' }).contains(schedule)).toBe(true);
  expect(schedule.getAttribute('aria-controls')).toBe(panel.id);
  expect(panel.getAttribute('aria-labelledby')).toBe(schedule.id);

  fireEvent.click(screen.getByRole('tab', { name: 'Overview' }));
  expect((await screen.findByRole('tabpanel', { name: 'Overview' })).textContent).toBe(
    'Course overview',
  );
  await waitFor(() => expect(document.getElementById(panel.id)?.hidden).toBe(true));
  expect(screen.queryByRole('tabpanel', { name: 'Schedule' })).toBeNull();
});
