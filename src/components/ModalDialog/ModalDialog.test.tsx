import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, expect, test, vi } from 'vitest';
import { Button } from '../Button';
import {
  ModalDialog,
  ModalDialogAction,
  ModalDialogActions,
  ModalDialogBody,
  ModalDialogClose,
  ModalDialogContent,
  ModalDialogDescription,
  ModalDialogHeader,
  ModalDialogHeading,
  ModalDialogTrigger,
} from './index';

beforeAll(() => {
  Object.defineProperty(HTMLElement.prototype, 'getAnimations', {
    configurable: true,
    value: () => [],
  });
});

afterEach(cleanup);

afterAll(() => {
  Reflect.deleteProperty(HTMLElement.prototype, 'getAnimations');
});

test('labels the modal and reports the action that closed it', async () => {
  const onOpenChange = vi.fn();
  render(
    <ModalDialog onOpenChange={onOpenChange}>
      <ModalDialogTrigger render={<Button />}>表示</ModalDialogTrigger>
      <ModalDialogContent style={{ display: 'block' }}>
        <ModalDialogHeader>
          <ModalDialogHeading>下書きの確認</ModalDialogHeading>
        </ModalDialogHeader>
        <ModalDialogBody>
          <ModalDialogDescription>下書きを破棄します。</ModalDialogDescription>
        </ModalDialogBody>
        <ModalDialogActions>
          <ModalDialogAction render={<Button />} value='discard'>
            破棄する
          </ModalDialogAction>
        </ModalDialogActions>
      </ModalDialogContent>
    </ModalDialog>,
  );

  fireEvent.click(screen.getByRole('button', { name: '表示' }));
  const dialog = await screen.findByRole('dialog', {
    name: '下書きの確認',
    description: '下書きを破棄します。',
  });
  expect(dialog.getAttribute('aria-modal')).toBe('true');
  await waitFor(() => expect(document.activeElement).toBe(within(dialog).getByRole('heading')));
  expect(within(dialog).queryByRole('button', { name: '閉じる' })).toBeNull();

  fireEvent.click(within(dialog).getByRole('button', { name: '破棄する' }));

  expect(onOpenChange).toHaveBeenLastCalledWith(
    false,
    expect.objectContaining({ reason: 'close-press', returnValue: 'discard' }),
  );
  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
});

test('closes an information modal using the labeled header button', async () => {
  render(
    <ModalDialog>
      <ModalDialogTrigger>表示</ModalDialogTrigger>
      <ModalDialogContent style={{ display: 'block' }}>
        <ModalDialogHeader>
          <ModalDialogHeading>お知らせ</ModalDialogHeading>
          <ModalDialogClose />
        </ModalDialogHeader>
      </ModalDialogContent>
    </ModalDialog>,
  );

  fireEvent.click(screen.getByRole('button', { name: '表示' }));
  const dialog = await screen.findByRole('dialog', { name: 'お知らせ' });
  fireEvent.click(within(dialog).getByRole('button', { name: '閉じる' }));

  await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
});
