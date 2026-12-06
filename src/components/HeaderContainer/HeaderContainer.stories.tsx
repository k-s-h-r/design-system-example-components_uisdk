import type { Meta, StoryObj } from '@storybook/react';
import { NavigationMenuLink } from '@ui-sdk/react/navigation-menu';
import { useId, useState } from 'react';
import { HeaderContainer } from '.';
import { HamburgerMenuButton } from '../HamburgerMenuButton/HamburgerMenuButton';
import { HorizontalMenu } from '../HorizontalMenu';
import { MegaMenu } from '../MegaMenu';
import { MenuList, MenuListItem, MenuListLink } from '../MenuList';
import { MenuListBox } from '../MenuListBox';

const destinations = [
  { href: 'https://design.digital.go.jp/dads/components/', label: 'コンポーネント一覧' },
  { href: 'https://design.digital.go.jp/dads/components/button/', label: 'ボタン' },
  { href: 'https://design.digital.go.jp/dads/components/table/', label: 'テーブル' },
];

const navigation = (
  <HorizontalMenu
    items={[
      {
        id: 'home',
        kind: 'link',
        label: 'ホーム',
        href: 'https://design.digital.go.jp/dads/',
        current: true,
      },
      {
        id: 'components',
        kind: 'panel',
        label: 'コンポーネント',
        content: (
          <MegaMenu className='grid gap-6 sm:grid-cols-2'>
            <div>
              <h2 className='text-dns-20B-130'>コンポーネント</h2>
              <p className='mt-2 text-dns-16N-150'>
                画面を構成する共通部品の使い方と実装サンプルを確認できます。
              </p>
            </div>
            <MenuList>
              {destinations.map(({ href, label }) => (
                <MenuListItem key={href}>
                  <NavigationMenuLink render={<MenuListLink href={href} />}>
                    {label}
                  </NavigationMenuLink>
                </MenuListItem>
              ))}
            </MenuList>
          </MegaMenu>
        ),
      },
      {
        id: 'resources',
        kind: 'link',
        label: 'リソース',
        href: 'https://design.digital.go.jp/dads/resources/',
      },
    ]}
  />
);

const meta = {
  title: 'Component/HeaderContainer',
  component: HeaderContainer,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    logo: (
      <a
        className='text-dns-20B-130 hover:underline focus-visible:bg-yellow-300 focus-visible:outline-4 focus-visible:outline-black'
        href='https://design.digital.go.jp/dads/'
      >
        デジタル庁デザインシステム
      </a>
    ),
    utilities: (
      <MenuListBox label='関連情報' align='end'>
        <MenuList>
          <MenuListItem>
            <MenuListLink href='https://www.digital.go.jp/'>デジタル庁</MenuListLink>
          </MenuListItem>
          <MenuListItem>
            <MenuListLink href='https://design.digital.go.jp/dads/updates-dads/'>
              更新情報
            </MenuListLink>
          </MenuListItem>
        </MenuList>
      </MenuListBox>
    ),
    navigation,
  },
} satisfies Meta<typeof HeaderContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

function ResponsiveHeader(args: import('.').HeaderContainerProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <HeaderContainer
      {...args}
      mobileMenuButton={
        <HamburgerMenuButton
          aria-controls={id}
          aria-expanded={open}
          label={{ open: 'メニュー', close: '閉じる' }}
          onClick={() => setOpen(!open)}
          orientation='horizontal'
        />
      }
      mobileMenu={
        <nav id={id} hidden={!open} aria-label='グローバルナビゲーション'>
          <MenuList>
            <MenuListItem>
              <MenuListLink href='https://design.digital.go.jp/dads/' aria-current='page'>
                ホーム
              </MenuListLink>
            </MenuListItem>
            {destinations.map(({ href, label }) => (
              <MenuListItem key={href}>
                <MenuListLink href={href}>{label}</MenuListLink>
              </MenuListItem>
            ))}
            <MenuListItem>
              <MenuListLink href='https://design.digital.go.jp/dads/resources/'>
                リソース
              </MenuListLink>
            </MenuListItem>
          </MenuList>
        </nav>
      }
    />
  );
}

export const WideFull: Story = { render: (args) => <ResponsiveHeader {...args} /> };
export const WideSlim: Story = {
  args: { wideLayout: 'slim' },
  render: (args) => <ResponsiveHeader {...args} />,
};
