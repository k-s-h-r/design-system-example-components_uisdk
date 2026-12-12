import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { Carousel, type CarouselSlide } from '@/components/Carousel';
import { Heading, HeadingTitle } from '@/components/Heading';
import coast from './story-assets/coast.webp';
import forest from './story-assets/forest.webp';
import lake from './story-assets/lake.webp';

const slides: readonly CarouselSlide[] = [
  {
    id: 'forest',
    src: forest,
    alt: '木漏れ日が差す森の遊歩道',
  },
  {
    id: 'lake',
    src: lake,
    alt: '山に囲まれた湖に浮かぶ小舟',
  },
  {
    id: 'coast',
    src: coast,
    alt: '白い砂浜に打ち寄せる青い波',
  },
];

const meta = {
  title: 'Component/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  args: { label: '自然公園の風景', slides },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = {
  slideCount: 1 | 2 | 3;
  width: 'wide' | 'narrow';
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { slideCount: 3, width: 'wide' },
  argTypes: {
    slideCount: { control: 'inline-radio', options: [1, 2, 3] },
    width: {
      control: { type: 'radio', labels: { wide: '広い', narrow: '狭い' } },
      options: ['wide', 'narrow'],
    },
  },
  parameters: { controls: { include: ['slideCount', 'width'] } },
  render: ({ slideCount, width }) => (
    <Carousel
      className={width === 'narrow' ? 'max-w-sm' : 'max-w-6xl'}
      key={slideCount}
      label='自然公園の風景'
      slides={slides.slice(0, slideCount)}
    />
  ),
};

export const Container: Story = {
  name: 'コンテナタイプ',
  render: (args) => (
    <div className='mx-auto grid max-w-6xl gap-4'>
      <Heading size='24'>
        <HeadingTitle level='h2'>自然公園の風景</HeadingTitle>
      </Heading>
      <Carousel {...args} />
    </div>
  ),
};

export const Featured: Story = {
  name: '打ち出しタイプ',
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <div className='px-4 pt-4 desktop:px-12'>
      <Carousel {...args} />
    </div>
  ),
};

export const Narrow: Story = {
  name: '幅狭サイズ',
  args: { className: 'max-w-sm' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('button', { name: 'すべてのスライド' });

    await userEvent.click(canvas.getByRole('button', { name: '次のスライド' }));
    await userEvent.click(toggle);
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(canvas.getByRole('img', { name: slides[1].alt })).toBeVisible();
    await expect(within(canvas.getByRole('list')).getAllByRole('img')).toHaveLength(2);
    await expect(canvas.queryByRole('button', { name: '次のスライド' })).not.toBeInTheDocument();

    await userEvent.click(toggle);
    await userEvent.click(canvas.getByRole('button', { name: '前のスライド' }));
    await expect(canvas.getByText('1 / 3', { exact: true })).toBeVisible();
  },
};

export const SingleSlide: Story = {
  name: 'シングル',
  args: { slides: slides.slice(0, 1) },
};
