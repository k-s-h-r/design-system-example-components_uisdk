import type { Meta, StoryObj } from '@storybook/react-vite';
import { useRef, useState } from 'react';
import { useArgs } from 'storybook/preview-api';
import { expect, fn, userEvent, within } from 'storybook/test';
import { Button } from '../Button';
import { ChipTag } from './ChipTag';

const meta = {
  title: 'Component/ChipTag',
  component: ChipTag,
  tags: ['autodocs'],
  args: { label: '現行法令', onRemove: fn() },
} satisfies Meta<typeof ChipTag>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = { label: string; disabled: boolean; removed: boolean };

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { label: '現行法令', disabled: false, removed: false },
  parameters: { controls: { include: ['label', 'disabled', 'removed'] } },
  render: ({ label, disabled, removed }) => {
    const [, updateArgs] = useArgs<PlaygroundArgs>();

    return removed ? (
      <Button variant='tertiary' onPress={() => updateArgs({ removed: false })}>
        タグを戻す
      </Button>
    ) : (
      <ChipTag label={label} disabled={disabled} onRemove={() => updateArgs({ removed: true })} />
    );
  },
};

const initialFilters = ['現行法令', '法令', '勅令', '関連度順', '10件'];

function SearchFilters() {
  const [filters, setFilters] = useState(initialFilters);
  const [submitted, setSubmitted] = useState('');
  const resetButton = useRef<HTMLButtonElement>(null);

  return (
    <form
      className='grid max-w-xl gap-4'
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSubmitted(data.getAll('filter').join('、') || '絞り込みなし');
      }}
    >
      <p className='text-std-16B-170'>検索条件</p>
      {filters.length > 0 ? (
        <ul
          aria-label='検索条件'
          className='flex list-disc flex-wrap gap-2 marker:text-transparent'
        >
          {filters.map((filter) => (
            <li key={filter}>
              <input type='hidden' name='filter' value={filter} />
              <ChipTag
                label={filter}
                onRemove={(event) => {
                  const item = event.currentTarget.closest('li');
                  const neighbor = item?.nextElementSibling ?? item?.previousElementSibling;
                  (neighbor?.querySelector('button') ?? resetButton.current)?.focus();
                  setFilters(filters.filter((value) => value !== filter));
                }}
              />
            </li>
          ))}
        </ul>
      ) : (
        <p>検索条件はありません。</p>
      )}
      <div className='flex flex-wrap gap-2'>
        <Button type='submit'>適用</Button>
        <Button
          type='button'
          variant='secondary'
          ref={resetButton}
          onClick={() => setFilters(initialFilters)}
        >
          検索条件を戻す
        </Button>
      </div>
      <output>{submitted}</output>
    </form>
  );
}

export const SearchFilterForm: Story = {
  render: () => <SearchFilters />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: '現行法令を削除' }));
    await expect(canvas.queryByRole('button', { name: '現行法令を削除' })).not.toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: '法令を削除' })).toHaveFocus();
    await userEvent.click(canvas.getByRole('button', { name: '適用' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('法令、勅令、関連度順、10件');
  },
};
