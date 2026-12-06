import type { Meta, StoryObj } from '@storybook/react';
import { MegaMenu } from '.';
import { MenuList, MenuListItem, MenuListLink } from '../MenuList';

const meta = {
  title: 'Component/MegaMenu',
  component: MegaMenu,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: '水平メニューから開くパネルの中に、リンクや補足情報を配置します。',
      },
    },
  },
} satisfies Meta<typeof MegaMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Example: Story = {
  args: {
    className: 'rounded-8 border border-solid-gray-420 shadow-1',
    children: (
      <div className='grid gap-6 sm:grid-cols-2'>
        <div>
          <h2 className='text-dns-20B-130'>コンポーネント</h2>
          <p className='mt-2 text-dns-16N-150'>
            各コンポーネントの使い方と実装サンプルを確認できます。
          </p>
        </div>
        <MenuList>
          <MenuListItem>
            <MenuListLink href='https://design.digital.go.jp/dads/components/'>
              コンポーネント一覧
            </MenuListLink>
          </MenuListItem>
          <MenuListItem>
            <MenuListLink href='https://design.digital.go.jp/dads/components/button/'>
              ボタン
            </MenuListLink>
          </MenuListItem>
          <MenuListItem>
            <MenuListLink href='https://design.digital.go.jp/dads/components/table/'>
              テーブル
            </MenuListLink>
          </MenuListItem>
        </MenuList>
      </div>
    ),
  },
};
