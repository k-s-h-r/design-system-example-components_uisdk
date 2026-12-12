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

type PlaygroundArgs = {
  orientation: 'horizontal' | 'vertical';
  openLabel: string;
  closeLabel: string;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { orientation: 'horizontal', openLabel: 'メニュー', closeLabel: '閉じる' },
  argTypes: {
    orientation: { control: 'radio', options: ['horizontal', 'vertical'] },
    openLabel: { control: 'text' },
    closeLabel: { control: 'text' },
  },
  parameters: { controls: { include: ['orientation', 'openLabel', 'closeLabel'] } },
  render: ({ orientation, openLabel, closeLabel }) =>
    meta.render({ orientation, label: { open: openLabel, close: closeLabel } }),
};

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
