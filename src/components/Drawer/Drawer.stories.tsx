import type { Meta, StoryObj } from '@storybook/react';
import { Drawer, DrawerPanel, DrawerTrigger } from '.';
import { Button } from '../Button';
import { Link } from '../Link';

const meta = {
  title: 'Component/Drawer',
  component: Drawer,
  tags: ['autodocs'],
  args: { side: 'right' },
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button size='md' variant='secondary' />}>
        お知らせを開く
      </DrawerTrigger>
      <DrawerPanel title='お知らせ'>
        <div className='space-y-4 p-4'>
          <p>デザインシステムの更新情報をご覧いただけます。</p>
          <Link href='https://design.digital.go.jp/dads/updates-dads/'>更新情報を確認する</Link>
        </div>
      </DrawerPanel>
    </Drawer>
  ),
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = {
  side: 'left' | 'right';
  fullWidth: boolean;
  defaultOpen: boolean;
  title: string;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { side: 'right', fullWidth: false, defaultOpen: false, title: 'お知らせ' },
  argTypes: {
    side: { control: 'radio', options: ['left', 'right'] },
    fullWidth: { control: 'boolean' },
    defaultOpen: { control: 'boolean' },
    title: { control: 'text' },
  },
  parameters: { controls: { include: ['side', 'fullWidth', 'defaultOpen', 'title'] } },
  render: ({ side, fullWidth, defaultOpen, title }) => (
    <Drawer key={String(defaultOpen)} side={side} defaultOpen={defaultOpen}>
      <DrawerTrigger render={<Button size='md' variant='secondary' />}>
        お知らせを開く
      </DrawerTrigger>
      <DrawerPanel title={title} fullWidth={fullWidth}>
        <div className='space-y-4 p-4'>
          <p>デザインシステムの更新情報をご覧いただけます。</p>
          <Link href='https://design.digital.go.jp/dads/updates-dads/'>更新情報を確認する</Link>
        </div>
      </DrawerPanel>
    </Drawer>
  ),
};

export const Right: Story = {};
export const Left: Story = { args: { side: 'left' } };
export const FullWidth: Story = {
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button size='md' variant='secondary' />}>詳細を開く</DrawerTrigger>
      <DrawerPanel title='詳細情報' fullWidth>
        <div className='mx-auto max-w-2xl space-y-4 p-4'>
          <p>閲覧中のコンテンツに関する情報を表示しています。</p>
          <Link href='https://design.digital.go.jp/dads/'>デザインシステムを確認する</Link>
        </div>
      </DrawerPanel>
    </Drawer>
  ),
};

const sections = [
  ['予約の方法', '施設を利用するには、希望日の前日までに予約してください。'],
  ['利用の受付', '当日は受付で予約番号をお伝えください。'],
  ['持参するもの', '利用者カードと、氏名を確認できる書類をお持ちください。'],
  ['利用時間', '閉館の30分前までに片付けを済ませてください。'],
  ['予約の変更', '予約番号を確認のうえ、受付にご連絡ください。'],
  ['利用後の確認', '持ち込んだ書類や備品が残っていないか確認してください。'],
];

export const ScrollableContent: Story = {
  name: '本文が長い場合',
  render: (args) => (
    <Drawer {...args}>
      <DrawerTrigger render={<Button variant='secondary' />}>利用案内を開く</DrawerTrigger>
      <DrawerPanel title='施設の利用案内'>
        <div className='grid gap-6 p-4 text-std-16N-170'>
          {sections.map(([title, body]) => (
            <div key={title}>
              <h3 className='mb-2 text-std-18B-160'>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </DrawerPanel>
    </Drawer>
  ),
};
