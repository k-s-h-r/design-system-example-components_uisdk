import type { Meta, StoryObj } from '@storybook/react';
import { MenuList, MenuListItem, MenuListLink } from '.';

const meta = {
  title: 'Component/MenuList',
  component: MenuList,
  tags: ['autodocs'],
} satisfies Meta<typeof MenuList>;

export default meta;
type Story = StoryObj<typeof meta>;

const chevron = (
  <svg aria-hidden='true' width='16' height='16' viewBox='0 0 16 16'>
    <path d='m6 3 5 5-5 5' fill='none' stroke='currentColor' strokeWidth='1.5' />
  </svg>
);

export const Example: Story = {
  args: {
    className: 'w-full max-w-72',
    children: (
      <>
        <MenuListItem>
          <MenuListLink
            href='https://design.digital.go.jp/dads/'
            aria-current='page'
            endIcon={chevron}
          >
            ホーム
          </MenuListLink>
        </MenuListItem>
        <MenuListItem>
          <MenuListLink href='https://design.digital.go.jp/dads/components/' endIcon={chevron}>
            コンポーネント
          </MenuListLink>
        </MenuListItem>
        <MenuListItem>
          <MenuListLink href='https://design.digital.go.jp/dads/resources/' endIcon={chevron}>
            リソース
          </MenuListLink>
        </MenuListItem>
      </>
    ),
  },
};
