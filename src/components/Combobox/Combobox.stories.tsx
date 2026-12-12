import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Button } from '../Button';
import { Combobox, type ComboboxOption } from './Combobox';

const prefectures: ComboboxOption[] = [
  { value: '01', label: '北海道', keywords: ['ほっかいどう'] },
  { value: '04', label: '宮城県', keywords: ['みやぎ', '仙台'] },
  { value: '13', label: '東京都', keywords: ['とうきょう', '東京'] },
  { value: '14', label: '神奈川県', keywords: ['かながわ', '横浜'] },
  { value: '23', label: '愛知県', keywords: ['あいち', '名古屋'] },
  { value: '27', label: '大阪府', keywords: ['おおさか'] },
  { value: '40', label: '福岡県', keywords: ['ふくおか', '博多'] },
  { value: '47', label: '沖縄県', keywords: ['おきなわ', '那覇'] },
];

const appNames = [
  'かんたん文書要約',
  '議事録要約ツール',
  '条例・規則要約アシスト',
  '統計データ検索',
];

const prefectureNames = prefectures.map(({ label }) => label);
const selectionArgs = { mode: 'selection', label: '都道府県', options: prefectures } as const;

const meta = {
  title: 'Component/Combobox',
  component: Combobox,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = { mode: 'selection' | 'input'; label: string; placeholder: string };

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { mode: 'selection', label: '都道府県', placeholder: '都道府県を指定' },
  argTypes: { mode: { control: 'radio', options: ['selection', 'input'] } },
  parameters: { controls: { include: ['mode', 'label', 'placeholder'] } },
  render: ({ mode, ...args }) =>
    mode === 'input' ? (
      <Combobox {...args} mode='input' options={prefectureNames} />
    ) : (
      <Combobox {...args} mode='selection' options={prefectures} />
    ),
};

export const InputAssistance: Story = {
  args: { mode: 'input', label: 'アプリ名', placeholder: '例：要約', options: appNames },
};

function ExampleForm() {
  const [submitted, setSubmitted] = useState('');
  return (
    <form
      className='grid max-w-md gap-4'
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const region = prefectures.find((option) => option.value === data.get('prefecture'));
        setSubmitted(
          `${region?.label ?? '都道府県の指定なし'} / ${String(data.get('app') || 'アプリ名の指定なし')}`,
        );
      }}
    >
      <Combobox label='都道府県' name='prefecture' options={prefectures} />
      <Combobox mode='input' label='アプリ名' name='app' options={appNames} />
      <div className='flex gap-2'>
        <Button type='submit'>検索</Button>
        <Button type='reset' variant='secondary' onClick={() => setSubmitted('')}>
          リセット
        </Button>
      </div>
      <output>{submitted}</output>
    </form>
  );
}

export const SearchForm: Story = {
  args: selectionArgs,
  render: () => <ExampleForm />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: '都道府県 選択してください' }));
    const filter = await within(canvasElement.ownerDocument.body).findByRole('combobox', {
      name: '都道府県の候補を絞り込む',
    });
    await userEvent.type(filter, '仙台');
    await userEvent.keyboard('{ArrowDown}{Enter}');
    await expect(canvas.getByRole('button', { name: '都道府県 宮城県' })).toHaveFocus();
    await userEvent.type(canvas.getByRole('combobox', { name: 'アプリ名' }), '自由入力のアプリ');
    await userEvent.click(canvas.getByRole('button', { name: '検索' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('宮城県 / 自由入力のアプリ');
  },
};
