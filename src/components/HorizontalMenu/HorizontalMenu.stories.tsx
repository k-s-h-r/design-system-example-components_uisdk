import type { Meta, StoryObj } from '@storybook/react';
import { NavigationMenuLink } from '@ui-sdk/react/navigation-menu';
import { HorizontalMenu, type HorizontalMenuItemData } from '.';
import { MenuList, MenuListItem, MenuListLink } from '../MenuList';

const items: HorizontalMenuItemData[] = [
  {
    id: 'dads',
    kind: 'link',
    label: 'ホーム',
    href: 'https://design.digital.go.jp/dads/',
    current: true,
  },
  {
    id: 'guides',
    kind: 'panel',
    label: 'ガイダンス',
    content: (
      <MenuList className='min-w-56 py-2'>
        <MenuListItem>
          <NavigationMenuLink
            render={<MenuListLink href='https://design.digital.go.jp/dads/guidance/' />}
          >
            ガイダンス一覧
          </NavigationMenuLink>
        </MenuListItem>
        <MenuListItem>
          <NavigationMenuLink
            render={<MenuListLink href='https://design.digital.go.jp/dads/foundations/' />}
          >
            基本デザイン
          </NavigationMenuLink>
        </MenuListItem>
      </MenuList>
    ),
  },
  {
    id: 'components',
    kind: 'panel',
    label: 'コンポーネント',
    content: (
      <MenuList className='min-w-56 py-2'>
        <MenuListItem>
          <NavigationMenuLink
            render={<MenuListLink href='https://design.digital.go.jp/dads/components/' />}
          >
            コンポーネント一覧
          </NavigationMenuLink>
        </MenuListItem>
        <MenuListItem>
          <NavigationMenuLink
            render={<MenuListLink href='https://design.digital.go.jp/dads/components/table/' />}
          >
            テーブル
          </NavigationMenuLink>
        </MenuListItem>
      </MenuList>
    ),
  },
];

const meta = {
  title: 'Component/HorizontalMenu',
  component: HorizontalMenu,
  tags: ['autodocs'],
  args: { items },
  parameters: {
    docs: {
      description: {
        component: 'サイトの主要なリンクを横に並べます。サブメニューは項目を選択すると開きます。',
      },
    },
  },
} satisfies Meta<typeof HorizontalMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Example: Story = {};
export const PanelOpen: Story = { args: { defaultValue: 'guides' } };
