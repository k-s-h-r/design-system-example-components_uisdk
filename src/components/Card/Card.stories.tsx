import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChipLabel } from '../ChipLabel';
import { Heading, HeadingTitle } from '../Heading';
import { Image } from '../Image';
import libraryRoute from '../Image/library-route.png';
import { Link } from '../Link';
import { Card } from './Card';

const meta = {
  id: 'Component/Card',
  title: 'Component/Card',
  component: Card,
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = Pick<React.ComponentProps<typeof Card>, 'layout'> & {
  showActions: boolean;
  showMedia: boolean;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { layout: 'vertical', showActions: true, showMedia: true },
  argTypes: {
    layout: {
      control: 'radio',
      options: ['vertical', 'horizontal'],
      if: { arg: 'showMedia' },
    },
    showActions: { control: 'boolean' },
    showMedia: { control: 'boolean' },
  },
  parameters: { controls: { include: ['layout', 'showMedia', 'showActions'] } },
  render: ({ layout, showActions, showMedia }) => (
    <Card
      actions={showActions ? <Link href={libraryRoute}>経路図を開く</Link> : undefined}
      className='max-w-2xl'
      layout={layout}
      media={
        showMedia ? (
          <Image
            src={libraryRoute}
            alt='中央図書館への経路図'
            width={720}
            height={404}
            className='w-full sm:h-full sm:object-cover'
          />
        ) : undefined
      }
    >
      <Heading size='20'>
        <HeadingTitle level='h2'>中央図書館へのアクセス</HeadingTitle>
      </Heading>
      <p>駅前から約8分です。公園の北側を通って橋を渡ります。</p>
    </Card>
  ),
};

export const Default: Story = {
  name: 'テキストカード',
  args: {
    className: 'max-w-md',
    children: (
      <>
        <Heading size='20'>
          <HeadingTitle level='h2'>
            <Link href='https://design.digital.go.jp/dads/'>デジタル庁デザインシステム</Link>
          </HeadingTitle>
        </Heading>
        <p>
          行政サービスのウェブサイトやアプリを設計するときに使える、基本方針とコンポーネントを紹介します。
        </p>
      </>
    ),
  },
};

export const WithMediaAndActions: Story = {
  name: '画像と補助リンク付き',
  args: {
    className: 'max-w-2xl',
    layout: 'horizontal',
    media: (
      <Image
        src={libraryRoute}
        alt='駅前から公園の北側を通って図書館に向かう経路図'
        width={720}
        height={404}
        className='w-full sm:h-full sm:object-cover'
      />
    ),
    children: (
      <>
        <ChipLabel variant='filled-outline' color='blue' className='w-fit'>
          施設案内
        </ChipLabel>
        <Heading size='20'>
          <HeadingTitle level='h2'>中央図書館へのアクセス</HeadingTitle>
        </Heading>
        <p>駅前から徒歩約8分です。公園の北側を通り、橋を渡った先に中央図書館があります。</p>
      </>
    ),
    actions: <Link href={libraryRoute}>経路図を開く</Link>,
  },
};
