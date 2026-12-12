import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Select } from '../Select';
import { SearchBox, type SearchBoxProps } from './SearchBox';

const meta = {
  title: 'Component/SearchBox',
  component: SearchBox,
  tags: ['autodocs'],
  args: {
    label: 'サイト内検索',
    placeholder: 'キーワードを入力',
    submitLabel: '検索',
  },
  decorators: [
    (Story) => (
      <div className='max-w-2xl'>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SearchBox>;

export default meta;
type Story = StoryObj<typeof meta>;

function SearchExample(props: SearchBoxProps) {
  const [summary, setSummary] = useState('');
  return (
    <div className='grid gap-4'>
      <SearchBox
        {...props}
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const query = String(data.get(props.name ?? 'q') ?? '').trim();
          const filters = ['scope', 'sort', 'limit'].flatMap((name) => {
            const value = data.get(name);
            return typeof value === 'string' && value ? [value] : [];
          });
          setSummary(
            [query ? `「${query}」で検索` : 'すべてのキーワードで検索', ...filters].join(' / '),
          );
        }}
      />
      <output>{summary}</output>
    </div>
  );
}

export const Playground: Story = {
  parameters: { controls: { include: ['label', 'placeholder', 'submitLabel'] } },
  render: (args) => <SearchExample {...args} />,
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('searchbox', { name: args.label });
    await userEvent.type(input, '申請{Enter}');
    await expect(canvas.getByRole('status')).toHaveTextContent('「申請」で検索');
    await userEvent.click(canvas.getByRole('button', { name: '検索語をクリア' }));
    await expect(input).toHaveValue('');
    await expect(input).toHaveFocus();
  },
};

export const AdvancedSearch: Story = {
  args: {
    scope: (
      <label className='grid gap-1 text-std-16N-170'>
        検索対象
        <Select name='scope' blockSize='md'>
          <option value='すべて'>すべて</option>
          <option value='行政手続'>行政手続</option>
          <option value='お知らせ'>お知らせ</option>
        </Select>
      </label>
    ),
    advancedFilters: (
      <div className='flex flex-wrap gap-4'>
        <label className='grid gap-1 text-std-16N-170'>
          並び順
          <Select name='sort' blockSize='md'>
            <option value='関連度順'>関連度順</option>
            <option value='新着順'>新着順</option>
          </Select>
        </label>
        <label className='grid gap-1 text-std-16N-170'>
          表示件数
          <Select name='limit' blockSize='md'>
            <option value='10件'>10件</option>
            <option value='20件'>20件</option>
            <option value='50件'>50件</option>
          </Select>
        </label>
      </div>
    ),
    keywords: ['マイナンバーカード 申請', 'マイナンバーカード 健康保険証', 'パスポート 更新'],
  },
  render: Playground.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.selectOptions(canvas.getByLabelText('検索対象'), '行政手続');
    await userEvent.click(canvas.getByRole('button', { name: '詳細検索' }));
    await userEvent.selectOptions(canvas.getByLabelText('並び順'), '新着順');
    await userEvent.click(canvas.getByRole('button', { name: '詳細検索' }));
    await userEvent.click(canvas.getByRole('button', { name: 'パスポート 更新' }));
    await expect(canvas.getByRole('status')).toHaveTextContent(
      '「パスポート 更新」で検索 / 行政手続 / 新着順 / 10件',
    );
  },
};
