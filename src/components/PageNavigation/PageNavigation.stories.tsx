import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { PageNavigation } from '@/components/PageNavigation';

const meta = {
  title: 'Component/PageNavigation',
  component: PageNavigation,
  tags: ['autodocs'],
  args: { pageCount: 24, defaultPage: 13 },
} satisfies Meta<typeof PageNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = {
  name: 'テキスト',
};

export const Outline: Story = {
  name: 'アウトライン',
  args: { variant: 'outline', counter: 'text' },
};

export const Arrow: Story = {
  name: '丸型の矢印',
  args: { variant: 'arrow' },
};

export const RelatedArticles: Story = {
  name: '記事の前後に移動するリンク',
  args: {
    page: 2,
    pageCount: 3,
    counter: false,
    variant: 'outline',
    previousLabel: 'テーブル／データテーブル',
    nextLabel: 'テーブルコントロール',
    'aria-label': '関連するコンポーネント',
    getHref: (page) =>
      page === 1
        ? 'https://design.digital.go.jp/dads/components/table/'
        : 'https://design.digital.go.jp/dads/components/table-control/',
  },
};

export const Boundaries: Story = {
  name: '先頭と末尾',
  args: { pageCount: 2, defaultPage: 1, variant: 'arrow' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const next = canvas.getByRole('button', { name: '次のページ' });
    await expect(canvas.queryByRole('button', { name: '前のページ' })).not.toBeInTheDocument();
    next.focus();
    await userEvent.keyboard('{Enter}');

    const previous = canvas.getByRole('button', { name: '前のページ' });
    await expect(previous).toHaveFocus();
    await expect(canvas.queryByRole('button', { name: '次のページ' })).not.toBeInTheDocument();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('button', { name: '次のページ' })).toHaveFocus();
  },
};
