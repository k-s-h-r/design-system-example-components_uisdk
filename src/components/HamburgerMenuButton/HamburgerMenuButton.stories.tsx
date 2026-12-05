import type { Meta, StoryObj } from '@storybook/react';
import {
  Drawer,
  DrawerBackdrop,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from '@ui-sdk/react/drawer';
import { Button } from '@/components/Button';
import { HamburgerMenuButton } from '@/components/HamburgerMenuButton';
import { Link } from '@/components/Link';

const meta = {
  title: 'Component/HamburgerMenuButton',
  component: HamburgerMenuButton,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      options: ['horizontal', 'vertical'],
      control: { type: 'radio' },
    },
  },
  render: (args) => (
    <Drawer modal side='right'>
      <DrawerTrigger render={<HamburgerMenuButton {...args} />} />
      <DrawerBackdrop className='bg-black/45' />
      <DrawerContent className='flex h-dvh w-full max-w-sm flex-col gap-4 bg-white p-6 shadow-2'>
        <div className='flex items-center justify-between gap-4 border-b border-solid-gray-420 pb-4'>
          <DrawerTitle className='text-std-20B-150'>{args.label.open}</DrawerTitle>
          <DrawerClose render={<Button size='sm' variant='tertiary' />}>
            {args.label.close ?? args.label.open}
          </DrawerClose>
        </div>
        <nav aria-label={args.label.open} className='min-h-0 flex-1 overflow-y-auto'>
          <ul className='grid gap-2'>
            <li>
              <Link
                className='flex min-h-11 items-center px-2'
                href='https://design.digital.go.jp/dads/'
              >
                デザインシステム
              </Link>
            </li>
            <li>
              <Link
                className='flex min-h-11 items-center px-2'
                href='https://design.digital.go.jp/dads/components/'
              >
                コンポーネント
              </Link>
            </li>
          </ul>
        </nav>
      </DrawerContent>
    </Drawer>
  ),
} satisfies Meta<typeof HamburgerMenuButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HorizontalJapaneseLabel: Story = {
  args: {
    orientation: 'horizontal',
    label: { open: 'メニュー', close: '閉じる' },
  },
};

export const VerticalJapaneseLabel: Story = {
  args: {
    orientation: 'vertical',
    label: { open: 'メニュー', close: '閉じる' },
  },
};

export const HorizontalEnglishLabel: Story = {
  args: {
    orientation: 'horizontal',
    label: { open: 'MENU', close: 'CLOSE' },
  },
};

export const VerticalEnglishLabel: Story = {
  args: {
    orientation: 'vertical',
    label: { open: 'MENU', close: 'CLOSE' },
    labelClassName: 'tracking-wider',
  },
};
