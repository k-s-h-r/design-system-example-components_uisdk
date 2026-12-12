import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { MenuListBox, MenuListBoxClose } from '.';
import { MenuList, MenuListButton, MenuListItem, MenuListLink } from '../MenuList';

const meta = {
  title: 'Component/MenuListBox',
  component: MenuListBox,
  tags: ['autodocs'],
  args: {
    label: '関連ページ',
    children: (
      <MenuList>
        <MenuListItem>
          <MenuListLink href='https://design.digital.go.jp/dads/components/'>
            コンポーネント一覧
          </MenuListLink>
        </MenuListItem>
        <MenuListItem>
          <MenuListLink href='https://design.digital.go.jp/dads/resources/'>リソース</MenuListLink>
        </MenuListItem>
      </MenuList>
    ),
  },
} satisfies Meta<typeof MenuListBox>;

export default meta;
type Story = StoryObj<typeof meta>;

type PlaygroundArgs = {
  label: string;
  align: 'start' | 'end';
  defaultOpen: boolean;
};

export const Playground: StoryObj<PlaygroundArgs> = {
  args: { label: '関連ページ', align: 'start', defaultOpen: false },
  argTypes: {
    label: { control: 'text' },
    align: { control: 'radio', options: ['start', 'end'] },
    defaultOpen: { control: 'boolean' },
  },
  parameters: { controls: { include: ['label', 'align', 'defaultOpen'] } },
  render: ({ label, align, defaultOpen }) => (
    <div className='flex min-h-48 justify-center'>
      <MenuListBox key={String(defaultOpen)} label={label} align={align} defaultOpen={defaultOpen}>
        {meta.args.children}
      </MenuListBox>
    </div>
  ),
};

export const Example: Story = {};

export const EndAligned: Story = {
  args: { align: 'end' },
  render: (args) => (
    <div className='flex justify-end'>
      <MenuListBox {...args} />
    </div>
  ),
};

function DocumentActions() {
  const [favorite, setFavorite] = useState(false);
  return (
    <>
      <MenuListBox label='資料の操作'>
        <MenuList>
          <MenuListItem>
            <MenuListBoxClose render={<MenuListButton onClick={() => setFavorite(!favorite)} />}>
              {favorite ? 'お気に入りから削除' : 'お気に入りに追加'}
            </MenuListBoxClose>
          </MenuListItem>
        </MenuList>
      </MenuListBox>
      <output className='mt-4 block'>
        {favorite ? 'お気に入りに登録済み' : 'お気に入りに未登録'}
      </output>
    </>
  );
}

export const Actions: Story = { render: () => <DocumentActions /> };
