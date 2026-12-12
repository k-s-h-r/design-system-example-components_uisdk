import type { Meta, StoryObj } from '@storybook/react-vite';
import { useArgs, useEffect } from 'storybook/preview-api';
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

type PlaygroundArgs = {
  variant: 'text' | 'outline' | 'arrow';
  arrowSize: 'lg' | 'md' | 'sm' | 'xs';
  counter: 'none' | 'fraction' | 'text';
  pageCount: number;
  defaultPage: number;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { variant: 'text', arrowSize: 'lg', counter: 'fraction', pageCount: 24, defaultPage: 13 },
  argTypes: {
    variant: { control: 'radio', options: ['text', 'outline', 'arrow'] },
    arrowSize: {
      control: 'radio',
      options: ['lg', 'md', 'sm', 'xs'],
      if: { arg: 'variant', eq: 'arrow' },
    },
    counter: { control: 'radio', options: ['none', 'fraction', 'text'] },
    pageCount: { control: { type: 'range', min: 1, max: 100, step: 1 } },
    defaultPage: { control: { type: 'range', min: 1, max: 100, step: 1 } },
  },
  parameters: {
    controls: { include: ['variant', 'arrowSize', 'counter', 'pageCount', 'defaultPage'] },
  },
  render: ({ variant, arrowSize, counter, pageCount, defaultPage }) => {
    const [, updateArgs] = useArgs<PlaygroundArgs>();
    const initialPage = Math.min(defaultPage, pageCount);

    useEffect(() => {
      if (initialPage !== defaultPage) updateArgs({ defaultPage: initialPage });
    }, [defaultPage, initialPage, updateArgs]);

    return (
      <PageNavigation
        key={`${pageCount}-${initialPage}`}
        {...(variant === 'arrow' ? { variant, arrowSize } : { variant })}
        counter={counter === 'none' ? false : counter}
        pageCount={pageCount}
        defaultPage={initialPage}
      />
    );
  },
};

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
