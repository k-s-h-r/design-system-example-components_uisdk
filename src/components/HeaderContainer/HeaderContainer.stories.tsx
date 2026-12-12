import type { Meta, StoryObj } from '@storybook/react';
import { NavigationMenuLink } from '@ui-sdk/react/navigation-menu';
import { HeaderContainer, type HeaderContainerProps } from '.';
import { Drawer, DrawerPanel, DrawerTrigger } from '../Drawer';
import { HamburgerMenuButton } from '../HamburgerMenuButton/HamburgerMenuButton';
import { HorizontalMenu } from '../HorizontalMenu';
import { MegaMenu } from '../MegaMenu';
import { MenuList, MenuListItem, MenuListLink } from '../MenuList';
import { MenuListBox } from '../MenuListBox';
import { MobileMenu } from '../MobileMenu';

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
    logo: <SiteLogo>デジタル庁デザインシステム</SiteLogo>,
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

function SiteLogo({ children }: { children: string }) {
  return (
    <a
      className='text-dns-20B-130 hover:underline focus-visible:bg-yellow-300 focus-visible:outline-4 focus-visible:outline-black'
      href='https://design.digital.go.jp/dads/'
    >
      {children}
    </a>
  );
}

function ResponsiveHeader({
  showMobileMenu = true,
  ...args
}: HeaderContainerProps & { showMobileMenu?: boolean }) {
  if (!showMobileMenu) return <HeaderContainer {...args} />;

  return (
    <Drawer side='right'>
      <HeaderContainer
        {...args}
        mobileMenuButton={
          <DrawerTrigger
            render={
              <HamburgerMenuButton
                label={{ open: 'メニュー', close: '閉じる' }}
                orientation='horizontal'
              />
            }
          />
        }
      />
      <DrawerPanel title='メニュー'>
        <MobileMenu
          aria-label='グローバルナビゲーション'
          items={[
            {
              kind: 'link',
              href: 'https://design.digital.go.jp/dads/',
              label: 'ホーム',
              'aria-current': 'page',
            },
            {
              kind: 'group',
              id: 'components',
              label: 'コンポーネント',
              links: [
                { kind: 'link', ...destinations[0] },
                { kind: 'link', ...destinations[1] },
                { kind: 'link', ...destinations[2] },
              ],
            },
            {
              kind: 'link',
              href: 'https://design.digital.go.jp/dads/resources/',
              label: 'リソース',
            },
          ]}
        />
      </DrawerPanel>
    </Drawer>
  );
}

type PlaygroundArgs = {
  wideLayout: NonNullable<HeaderContainerProps['wideLayout']>;
  logoLabel: string;
  showNavigation: boolean;
  showUtilities: boolean;
  showMobileMenu: boolean;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    wideLayout: 'full',
    logoLabel: 'デジタル庁デザインシステム',
    showNavigation: true,
    showUtilities: true,
    showMobileMenu: true,
  },
  argTypes: {
    wideLayout: { control: 'radio', options: ['full', 'slim'] },
    logoLabel: { control: 'text' },
    showNavigation: { control: 'boolean' },
    showUtilities: { control: 'boolean' },
    showMobileMenu: { control: 'boolean' },
  },
  parameters: {
    controls: {
      include: ['wideLayout', 'logoLabel', 'showNavigation', 'showUtilities', 'showMobileMenu'],
    },
  },
  render: ({ wideLayout, logoLabel, showNavigation, showUtilities, showMobileMenu }) => (
    <ResponsiveHeader
      wideLayout={wideLayout}
      logo={<SiteLogo>{logoLabel}</SiteLogo>}
      navigation={showNavigation ? navigation : undefined}
      utilities={showUtilities ? meta.args.utilities : undefined}
      showMobileMenu={showMobileMenu}
    />
  ),
};

export const WideFull: Story = { render: (args) => <ResponsiveHeader {...args} /> };
export const WideSlim: Story = {
  args: { wideLayout: 'slim' },
  render: (args) => <ResponsiveHeader {...args} />,
};
