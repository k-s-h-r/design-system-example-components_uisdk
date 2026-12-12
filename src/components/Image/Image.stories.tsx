import type { Meta, StoryObj } from '@storybook/react-vite';
import { Link } from '../Link';
import { Image } from './Image';
import libraryRoute from './library-route.png';

const meta = {
  id: 'Component/Image',
  title: 'Component/Image',
  component: Image,
  tags: ['autodocs'],
  args: {
    src: libraryRoute,
    alt: '駅前を出て公園の北側を通り、橋を渡って図書館に向かう徒歩経路',
    width: 720,
    height: 404,
  },
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = {
  alt: string;
  caption: string;
  showCaption: boolean;
  width: 360 | 540 | 720;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    alt: '駅前を出て公園の北側を通り、橋を渡って図書館に向かう徒歩経路',
    caption: '駅前から中央図書館までは徒歩約8分です。',
    showCaption: true,
    width: 720,
  },
  argTypes: {
    alt: { control: 'text' },
    caption: { control: 'text', if: { arg: 'showCaption' } },
    showCaption: { control: 'boolean' },
    width: { control: 'inline-radio', options: [360, 540, 720] },
  },
  parameters: { controls: { include: ['width', 'alt', 'showCaption', 'caption'] } },
  render: ({ alt, caption, showCaption, width }) => (
    <Image
      alt={alt}
      caption={showCaption ? caption : undefined}
      height={(width * 404) / 720}
      src={libraryRoute}
      width={width}
    />
  ),
};

export const Default: Story = { name: '画像' };

export const WithCaption: Story = {
  name: 'キャプション付き',
  args: {
    caption: '駅前から中央図書館までは徒歩約8分です。川を渡ったら、右手に図書館の入口があります。',
  },
};

export const Linked: Story = {
  name: '画像リンク',
  render: (args) => (
    <Link href={libraryRoute} className='block w-fit max-w-full'>
      <Image {...args} alt='中央図書館への経路図を原寸で表示' />
    </Link>
  ),
};
