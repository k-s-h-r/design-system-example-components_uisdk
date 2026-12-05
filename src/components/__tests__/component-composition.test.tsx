import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { FileInput } from '@ui-sdk/react/file-input';
import { afterEach, expect, it } from 'vitest';
import { Breadcrumb, Breadcrumbs } from '../Breadcrumb';
import { Divider } from '../Divider';
import {
  FileUpload,
  FileUploadArea,
  FileUploadDropArea,
  FileUploadItems,
  FileUploadRoot,
} from '../FileUpload';
import {
  LanguageSelector,
  LanguageSelectorMenu,
  LanguageSelectorMenuItem,
} from '../LanguageSelector';
import { StandardWithClose } from '../NotificationBanner/NotificationBanner.stories';
import { Pagination } from '../Pagination';
import { Radio, RadioGroup } from '../Radio';

afterEach(cleanup);
Element.prototype.getAnimations ??= () => [];

it('uses real links for pagination destinations and buttons for actions', () => {
  const getItemProps = (page: number) => (page === 4 ? { href: '#page-4' } : {});
  render(<Pagination value={5} total={10} getItemProps={getItemProps} />);

  const navigation = within(screen.getByRole('navigation', { name: 'ページナビゲーション' }));
  expect(navigation.getByRole('link', { name: '4' }).getAttribute('href')).toBe('#page-4');
  expect(navigation.getByRole('button', { name: '6' })).toBeTruthy();
});

it('puts breadcrumbs from nested fragments in their list and identifies the current page', () => {
  render(
    <Breadcrumbs>
      <Breadcrumb href='/'>ホーム</Breadcrumb>
      <>
        <Breadcrumb href='/guide'>ガイド</Breadcrumb>
        <>
          <Breadcrumb>現在のページ</Breadcrumb>
        </>
      </>
    </Breadcrumbs>,
  );

  const list = within(screen.getByRole('list'));
  expect(list.getAllByRole('listitem')).toHaveLength(3);
  expect(list.getByText('現在のページ').getAttribute('aria-current')).toBe('page');
});

it('exposes only the meaningful divider to assistive technology', () => {
  render(
    <>
      <Divider />
      <Divider decorative />
    </>,
  );
  expect(screen.getAllByRole('separator')).toHaveLength(1);
});

it('provides the SDK context for drop areas in both local upload compositions', async () => {
  render(
    <>
      <FileUpload>
        <FileUploadDropArea>独立したドロップエリア</FileUploadDropArea>
      </FileUpload>
      <FileUploadRoot droppable>
        <FileUploadArea>添付ファイルをドロップ</FileUploadArea>
        <FileUploadItems />
      </FileUploadRoot>
    </>,
  );

  expect(screen.getByText('独立したドロップエリア').getAttribute('data-slot')).toBe(
    'file-input-dropzone',
  );
  fireEvent.drop(screen.getByText('添付ファイルをドロップ'), {
    dataTransfer: { files: [new File(['sample'], 'sample.pdf')], types: ['Files'] },
  });
  expect(await screen.findByText('sample.pdf')).toBeTruthy();
});

it('preserves drop handling when a drop area is used directly inside an SDK file input', () => {
  const file = new File(['sample'], 'sample.pdf');
  const selected: File[] = [];
  render(
    <FileInput onValueChange={(files) => selected.push(...files)}>
      <FileUploadDropArea>ドロップ</FileUploadDropArea>
    </FileInput>,
  );

  fireEvent.drop(screen.getByText('ドロップ'), {
    dataTransfer: { files: [file], types: ['Files'] },
  });
  expect(selected).toEqual([file]);
});

it('shows each language once and retains the language page as a link', () => {
  render(
    <LanguageSelector defaultOpen>
      <LanguageSelectorMenu aria-label='Languages'>
        <LanguageSelectorMenuItem href='/en'>English</LanguageSelectorMenuItem>
        <LanguageSelectorMenuItem href='/fr' textValue='Français'>
          {() => 'Français'}
        </LanguageSelectorMenuItem>
      </LanguageSelectorMenu>
    </LanguageSelector>,
  );

  const english = screen.getByText('English');
  expect(english.getAttribute('role')).toBe('menuitem');
  expect(english.getAttribute('href')).toBe('/en');
  expect(screen.getByText('Français').getAttribute('href')).toBe('/fr');
});

it('keeps aria-disabled radio options focusable without selecting them on keyboard or click', () => {
  const { container } = render(
    <form>
      <RadioGroup name='answer' defaultValue='a'>
        <Radio value='a'>A</Radio>
        <Radio value='b' aria-disabled>
          B
        </Radio>
        <Radio value='c'>C</Radio>
      </RadioGroup>
    </form>,
  );
  const form = container.querySelector('form');
  const first = screen.getByRole('radio', { name: 'A' });
  const disabled = screen.getByRole('radio', { name: 'B' });

  act(() => first.focus());
  fireEvent.keyDown(first, { key: 'ArrowDown' });
  expect(document.activeElement).toBe(disabled);
  fireEvent.click(disabled);
  expect(new FormData(form).get('answer')).toBe('a');
  fireEvent.keyDown(disabled, { key: 'ArrowDown' });
  expect(new FormData(form).get('answer')).toBe('c');
});

it('includes an already selected aria-disabled radio value in form submission', () => {
  const { container } = render(
    <form>
      <RadioGroup name='answer' defaultValue='locked'>
        <Radio value='locked' aria-disabled>
          指定済み
        </Radio>
      </RadioGroup>
    </form>,
  );

  expect(new FormData(container.querySelector('form')).get('answer')).toBe('locked');
});

it('dismisses only the notification whose close button is pressed', () => {
  render(StandardWithClose.render());
  const buttons = screen.getAllByRole('button', { name: '閉じる' });
  fireEvent.click(buttons[0]);
  expect(screen.getAllByRole('button', { name: '閉じる' })).toHaveLength(buttons.length - 1);
});
