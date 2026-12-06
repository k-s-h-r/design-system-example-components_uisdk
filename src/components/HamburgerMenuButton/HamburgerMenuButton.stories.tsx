import type { Meta, StoryObj } from '@storybook/react';
import { Drawer, DrawerPanel, DrawerTrigger } from '@/components/Drawer';
import { HamburgerMenuButton } from '@/components/HamburgerMenuButton';
import { MobileMenu } from '@/components/MobileMenu';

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
    <Drawer side='right'>
      <DrawerTrigger render={<HamburgerMenuButton {...args} />} />
      <DrawerPanel title={args.label.open} closeLabel={args.label.close}>
        <MobileMenu
          aria-label={args.label.open}
          items={[
            { kind: 'link', href: 'https://design.digital.go.jp/dads/', label: 'デザインシステム' },
            {
              kind: 'link',
              href: 'https://design.digital.go.jp/dads/components/',
              label: 'コンポーネント',
            },
          ]}
        />
      </DrawerPanel>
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
