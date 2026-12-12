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

type MenuSection = 'dads' | 'guides' | 'components';

type PlaygroundArgs = {
  initiallyOpen: 'none' | Exclude<MenuSection, 'dads'>;
  currentSection: 'none' | MenuSection;
  panelAlign: 'start' | 'end';
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { initiallyOpen: 'none', currentSection: 'dads', panelAlign: 'start' },
  argTypes: {
    initiallyOpen: { control: 'select', options: ['none', 'guides', 'components'] },
    currentSection: { control: 'select', options: ['none', 'dads', 'guides', 'components'] },
    panelAlign: { control: 'radio', options: ['start', 'end'] },
  },
  parameters: { controls: { include: ['initiallyOpen', 'currentSection', 'panelAlign'] } },
  render: ({ initiallyOpen, currentSection, panelAlign }) => (
    <div className='min-h-48'>
      <HorizontalMenu
        key={initiallyOpen}
        defaultValue={initiallyOpen === 'none' ? undefined : initiallyOpen}
        items={items.map((item) =>
          item.kind === 'link'
            ? { ...item, current: item.id === currentSection }
            : { ...item, currentSection: item.id === currentSection, align: panelAlign },
        )}
      />
    </div>
  ),
};

export const Example: Story = {};
export const PanelOpen: Story = { args: { defaultValue: 'guides' } };
